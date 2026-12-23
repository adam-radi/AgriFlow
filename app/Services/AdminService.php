<?php

namespace App\Services;

use App\Enums\FarmerStatus;
use App\Enums\UserRole;
use App\Models\DeliveryGroup;
use App\Models\Harvest;
use App\Models\Order;
use App\Models\Payment;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class AdminService
{
    public function listUsers(Request $request)
    {
        $query = User::query();

        if ($request->has('role')) {
            $query->where('role', $request->role);
        }

        return $query->latest()->paginate(20);
    }

    public function approveFarmer(User $user): User
    {
        if ($user->role !== UserRole::Farmer) {
            throw ValidationException::withMessages([
                'user' => 'User is not a farmer.',
            ]);
        }

        $user->update(['farmer_status' => FarmerStatus::Approved]);

        return $user->fresh();
    }

    public function rejectFarmer(User $user): User
    {
        if ($user->role !== UserRole::Farmer) {
            throw ValidationException::withMessages([
                'user' => 'User is not a farmer.',
            ]);
        }

        $user->update(['farmer_status' => FarmerStatus::Rejected]);

        return $user->fresh();
    }

    public function createDeliveryUser(Request $request): User
    {
        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => bcrypt($request->password),
            'role'     => UserRole::Livreur,
            'phone'    => $request->input('phone'),
            'zone'     => $request->input('zone'),
        ]);

        return $user;
    }

    public function deleteUser(User $user): void
    {
        $user->delete();
    }

    public function globalStats(): array
    {
        $userStats = User::query()
            ->selectRaw('
                COUNT(*) as total_users,
                SUM(CASE WHEN role = ? THEN 1 ELSE 0 END) as total_farmers,
                SUM(CASE WHEN role = ? THEN 1 ELSE 0 END) as total_customers,
                SUM(CASE WHEN role = ? AND farmer_status = ? THEN 1 ELSE 0 END) as pending_farmers
            ', [
                UserRole::Farmer->value,
                UserRole::Client->value,
                UserRole::Farmer->value,
                FarmerStatus::Pending->value,
            ])
            ->first();

        $orderStats = Order::query()
            ->selectRaw("
                COUNT(*) as total_orders,
                SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) as delivered_orders
            ")
            ->first();

        return [
            'total_users'      => (int) ($userStats->total_users ?? 0),
            'total_products'   => Product::count(),
            'total_farmers'    => (int) ($userStats->total_farmers ?? 0),
            'total_customers'  => (int) ($userStats->total_customers ?? 0),
            'total_orders'     => (int) ($orderStats->total_orders ?? 0),
            'total_revenue'    => (float) Payment::where('status', 'paid')->sum('amount'),
            'delivered_orders' => (int) ($orderStats->delivered_orders ?? 0),
            'active_harvests'  => Harvest::where('status', 'open')->count(),
            'pending_farmers'  => (int) ($userStats->pending_farmers ?? 0),
        ];
    }

    public function listAllOrders(Request $request)
    {
        $query = Order::with('customer', 'items.product', 'payment');

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        return $query->latest()->paginate(20);
    }

    public function listAllProducts(Request $request)
    {
        return Product::with('user', 'productQuantities')->latest()->paginate(20);
    }

    public function listAllHarvests(Request $request)
    {
        return Harvest::with('product.user', 'product.productQuantities')->latest()->paginate(20);
    }

    public function listAllDeliveries(Request $request)
    {
        return DeliveryGroup::with('deliveryUser', 'items')->latest()->paginate(20);
    }
}

<?php

namespace App\Services;

use App\Models\Harvest;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;

class FarmerDashboardService
{
    public function stats(Request $request): array
    {
        $farmerId = $request->user()->id;

        $totalProducts = Product::where('user_id', $farmerId)->count();

        $activeHarvests = Harvest::join('products', 'harvests.product_id', '=', 'products.id')
            ->where('products.user_id', $farmerId)
            ->where('harvests.status', 'open')
            ->count();

        $orderStats = OrderItem::join('products', 'order_items.product_id', '=', 'products.id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('products.user_id', $farmerId)
            ->selectRaw(
                "COUNT(DISTINCT order_items.order_id) as total_orders_received,
                 COALESCE(SUM(CASE WHEN orders.status = 'delivered' THEN order_items.subtotal ELSE 0 END), 0) as total_revenue"
            )
            ->first();

        return [
            'total_products'        => $totalProducts,
            'active_harvests'       => $activeHarvests,
            'total_orders_received' => (int) ($orderStats->total_orders_received ?? 0),
            'total_revenue'         => (float) ($orderStats->total_revenue ?? 0),
        ];
    }

    public function receivedOrders(Request $request)
    {
        $farmerId = $request->user()->id;

        return Order::whereHas('items.product', fn ($q) => $q->where('user_id', $farmerId))
            ->with([
                'customer:id,name,email,phone,zone',
                'items.product:id,name,image_path,base_price,user_id',
                'items.quantityStandard:id,label,price',
            ])
            ->latest()
            ->paginate(15);
    }

    public function popularProducts(Request $request): array
    {
        $farmerId   = $request->user()->id;
        $productIds = Product::where('user_id', $farmerId)->pluck('id');

        return OrderItem::whereIn('product_id', $productIds)
            ->selectRaw('product_id, SUM(quantity) as total_qty, SUM(subtotal) as total_revenue')
            ->groupBy('product_id')
            ->with('product:id,name')
            ->orderByDesc('total_qty')
            ->limit(10)
            ->get()
            ->toArray();
    }
}

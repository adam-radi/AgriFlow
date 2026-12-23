<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    public function products(Request $request)
    {
        $perPage = min(max((int) $request->query('per_page', 15), 1), 50);
        $search = trim((string) $request->query('search', $request->query('q', '')));

        $query = Product::with(['productQuantities', 'user', 'harvests' => function ($q) {
            $q->where('status', 'open');
        }])
        ->where('is_available', true);

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        $products = $query->latest()->paginate($perPage);

        return $this->success(
            ProductResource::collection($products)->response()->getData(true)
        );
    }

    public function productDetails(string $id)
    {
        $product = Product::with(['productQuantities', 'user', 'harvests' => function ($q) {
            $q->where('status', 'open');
        }])
        ->findOrFail($id);

        return $this->success(new ProductResource($product));
    }
}

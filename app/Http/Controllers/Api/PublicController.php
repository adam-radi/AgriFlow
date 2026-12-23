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
        $query = Product::with(['productQuantities', 'user:id,name,zone', 'harvests' => function ($q) {
            $q->where('status', 'open');
        }])
        ->where('is_available', true);

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        if ($zone = trim((string) $request->query('zone', ''))) {
            if ($zone !== 'all') {
                $query->whereHas('user', fn ($q) => $q->where('zone', $zone));
            }
        }

        $products = $query->latest()->paginate(15);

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

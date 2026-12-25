<?php

namespace App\Services;

use Illuminate\Http\Request;
use App\Models\Product;
use App\Models\ProductQuantity;
use Illuminate\Auth\Access\AuthorizationException;

class ProductService
{
    public function __construct(
        private readonly ImageStorageService $imageStorage = new ImageStorageService()
    ) {
    }

    public function createProduct(Request $request): Product
    {
        $quantities = $request->input('quantities', []);
        $basePrice = 0;

        if (!empty($quantities)) {
            $prices = array_column($quantities, 'price');
            $basePrice = min($prices) ?? 0;
        }

        $imagePath = null;
        $imageFileId = null;
        if ($request->hasFile('image')) {
            $stored = $this->imageStorage->storeProductImage($request->file('image'));
            $imagePath = $stored['path'];
            $imageFileId = $stored['file_id'];
        }

        $product = Product::create([
            'name'          => $request->name,
            'description'   => $request->description,
            'user_id'       => $request->user()->id,
            'base_price'    => $basePrice,
            'image_path'    => $imagePath,
            'image_file_id' => $imageFileId,
        ]);

        if (!empty($quantities)) {
            foreach ($quantities as $qty) {
                ProductQuantity::create([
                    'product_id' => $product->id,
                    'label'      => $qty['label'],
                    'price'      => $qty['price'],
                ]);
            }
        }

        return $product->load('productQuantities');
    }

    public function updateProduct(Request $request, Product $product): Product
    {
        $this->authorizeOwnership($request, $product);

        $data = [
            'name'        => $request->name ?? $product->name,
            'description' => $request->description ?? $product->description,
        ];

        $oldImagePath = $product->image_path;
        $oldImageFileId = $product->image_file_id;
        $newImagePath = null;

        if ($request->hasFile('image')) {
            $stored = $this->imageStorage->storeProductImage($request->file('image'));
            $newImagePath = $stored['path'];
            $data['image_path'] = $stored['path'];
            $data['image_file_id'] = $stored['file_id'];
        }

        $product->update($data);

        if ($newImagePath && $oldImagePath && $oldImagePath !== $newImagePath) {
            $isStillUsed = Product::where('image_path', $oldImagePath)
                ->where('id', '!=', $product->id)
                ->exists();

            if (!$isStillUsed) {
                try {
                    $this->imageStorage->delete($oldImageFileId, $oldImagePath);
                    $this->imageStorage->deleteLegacyPublic($oldImagePath);
                } catch (\Throwable) {
                    // Ne pas bloquer la mise à jour si la suppression de l'ancienne image échoue.
                }
            }
        }

        if ($request->has('quantities')) {
            $quantities = $request->input('quantities', []);
            if (!empty($quantities)) {
                $product->productQuantities()->delete();
                foreach ($quantities as $qty) {
                    ProductQuantity::create([
                        'product_id' => $product->id,
                        'label'      => $qty['label'],
                        'price'      => $qty['price'],
                    ]);
                }
                $prices = array_column($quantities, 'price');
                $product->update(['base_price' => min($prices)]);
            }
        }

        return $product->fresh()->load('productQuantities');
    }

    public function deleteProduct(Request $request, Product $product): void
    {
        $this->authorizeOwnership($request, $product);

        $oldImagePath = $product->image_path;
        $oldImageFileId = $product->image_file_id;

        $product->delete();

        if ($oldImagePath) {
            $isStillUsed = Product::where('image_path', $oldImagePath)->exists();
            if (!$isStillUsed) {
                try {
                    $this->imageStorage->delete($oldImageFileId, $oldImagePath);
                    $this->imageStorage->deleteLegacyPublic($oldImagePath);
                } catch (\Throwable) {
                    // Ne pas bloquer la suppression du produit.
                }
            }
        }
    }

    public function fetchFarmerProduct(Request $request)
    {
        return Product::with('productQuantities')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();
    }

    public function manageQuantity(Request $request, Product $product): ProductQuantity
    {
        $this->authorizeOwnership($request, $product);

        $quantity = $product->productQuantities()
            ->where('label', $request->label)
            ->first();

        if (!$quantity) {
            $quantity = ProductQuantity::create([
                'product_id' => $product->id,
                'label'      => $request->label,
                'price'      => $request->price,
            ]);
        } else {
            $quantity->update([
                'price' => $request->price,
            ]);
        }

        return $quantity->fresh();
    }

    public function showProduct(Request $request, Product $product): Product
    {
        return Product::with(['productQuantities', 'harvests' => function ($q) {
            $q->where('status', 'open')->orderBy('start_date');
        }])->findOrFail($product->id);
    }

    private function authorizeOwnership(Request $request, Product $product): void
    {
        if ($request->user()->id !== $product->user_id) {
            throw new AuthorizationException('Unauthorized');
        }
    }
}

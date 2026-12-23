<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray($request): array
    {
        $imageUrl = null;
        if ($this->image_path) {
            $appUrl = rtrim((string) config('app.url'), '/');
            $isLocalDefault = $appUrl === '' || str_contains($appUrl, 'localhost') || str_contains($appUrl, '127.0.0.1');
            $baseUrl = (!$isLocalDefault)
                ? $appUrl
                : ($request ? $request->getSchemeAndHttpHost() : $appUrl);
            if (
                str_starts_with($baseUrl, 'http://')
                && !str_contains($baseUrl, 'localhost')
                && !str_contains($baseUrl, '127.0.0.1')
            ) {
                $baseUrl = 'https://' . substr($baseUrl, 7);
            }
            $imageUrl = rtrim($baseUrl, '/') . '/storage/' . ltrim($this->image_path, '/');
        }

        return [
            'id'          => $this->id,
            'name'        => $this->name,
            'description' => $this->description,
            'base_price'  => (float) $this->base_price,
            'price'       => (float) $this->base_price,
            'image'       => $imageUrl,
            'image_url'   => $imageUrl,
            'user_id'     => $this->user_id,
            'farmer'      => new UserResource($this->whenLoaded('user')),
            'quantities'  => ProductQuantityResource::collection($this->whenLoaded('productQuantities')),
            'harvests'    => HarvestResource::collection($this->whenLoaded('harvests')),
            'is_available' => $this->is_available ?? true,
            'created_at'  => $this->created_at,
            'updated_at'  => $this->updated_at,
        ];
    }
}

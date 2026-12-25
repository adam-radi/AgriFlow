<?php

namespace App\Console\Commands;

use App\Models\Product;
use App\Services\ImageStorageService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;

class MigrateProductImagesToImageKit extends Command
{
    protected $signature = 'agriflow:migrate-images-to-imagekit';

    protected $description = 'Migrate available local product images to ImageKit safely without breaking existing references';

    public function handle(ImageStorageService $imageStorage): int
    {
        $imageStorage->ensureConfigured();

        $products = Product::whereNotNull('image_path')->get(['id', 'name', 'image_path', 'image_file_id']);
        $migrated = 0;
        $alreadyOnImageKit = 0;
        $missing = 0;

        foreach ($products as $product) {
            $path = ltrim((string) $product->image_path, '/');

            if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
                $alreadyOnImageKit++;
                continue;
            }

            if ($product->image_file_id && $imageStorage->exists($product->image_file_id, $path)) {
                $alreadyOnImageKit++;
                continue;
            }

            if (!Storage::disk('public')->exists($path)) {
                $this->warn("Missing source file for product #{$product->id} ({$product->name}): {$path}");
                $missing++;
                continue;
            }

            $contents = Storage::disk('public')->get($path);
            $uploaded = $imageStorage->uploadRaw($contents, basename($path), 'products');

            if ($imageStorage->exists($uploaded['file_id'], $uploaded['path'])) {
                $product->update([
                    'image_path' => $uploaded['path'],
                    'image_file_id' => $uploaded['file_id'],
                ]);
                $this->info("Migrated product #{$product->id}: {$uploaded['url']}");
                $migrated++;
            } else {
                $this->error("Upload verification failed for product #{$product->id}: {$path}");
            }
        }

        $this->line("Summary — Migrated: {$migrated}, Already on ImageKit: {$alreadyOnImageKit}, Missing locally: {$missing}");

        return self::SUCCESS;
    }
}

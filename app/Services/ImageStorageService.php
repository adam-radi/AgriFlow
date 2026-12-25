<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class ImageStorageService
{
    private const UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';
    private const API_BASE_URL = 'https://api.imagekit.io/v1/files';

    public function ensureConfigured(): void
    {
        $config = config('services.imagekit', []);
        $required = [
            'IMAGEKIT_PRIVATE_KEY' => $config['private_key'] ?? null,
            'IMAGEKIT_URL_ENDPOINT' => $config['url_endpoint'] ?? null,
        ];

        $missing = [];
        foreach ($required as $envName => $value) {
            if (trim((string) $value) === '') {
                $missing[] = $envName;
            }
        }

        if ($missing !== []) {
            throw new RuntimeException(
                'ImageKit is not configured. Missing: '.implode(', ', $missing)
            );
        }
    }

    /**
     * @return array{path: string, file_id: string, url: string}
     */
    public function storeProductImage(UploadedFile $file): array
    {
        return $this->uploadUploadedFile($file, 'products');
    }

    /**
     * @return array{path: string, file_id: string, url: string}
     */
    public function uploadUploadedFile(UploadedFile $file, string $folder = 'products'): array
    {
        $this->ensureConfigured();

        $contents = file_get_contents($file->getRealPath());
        if ($contents === false) {
            throw new RuntimeException('Unable to read the uploaded image file.');
        }

        $extension = $file->getClientOriginalExtension() ?: 'webp';
        $uniqueName = Str::uuid()->toString().'.'.$extension;

        return $this->uploadRaw($contents, $uniqueName, $folder);
    }

    /**
     * @return array{path: string, file_id: string, url: string}
     */
    public function uploadRaw(string $contents, string $fileName, string $folder = 'products'): array
    {
        $this->ensureConfigured();

        $privateKey = (string) config('services.imagekit.private_key');
        $cleanFolder = '/'.trim($folder, '/');

        $response = Http::withBasicAuth($privateKey, '')
            ->timeout(30)
            ->attach('file', $contents, $fileName)
            ->post(self::UPLOAD_URL, [
                'fileName' => $fileName,
                'folder' => $cleanFolder,
                'useUniqueFileName' => 'true',
            ]);

        if (!$response->successful()) {
            throw new RuntimeException(
                'ImageKit upload failed (HTTP '.$response->status().').'
            );
        }

        $data = $response->json();
        $fileId = $data['fileId'] ?? null;
        $filePath = isset($data['filePath']) ? ltrim((string) $data['filePath'], '/') : null;
        $url = $data['url'] ?? null;

        if (!$fileId || !$filePath) {
            throw new RuntimeException('Invalid response received from ImageKit upload API.');
        }

        return [
            'path' => $filePath,
            'file_id' => $fileId,
            'url' => $url ?: ($this->publicUrl($filePath) ?? ''),
        ];
    }

    public function exists(?string $fileId, ?string $path = null): bool
    {
        $this->ensureConfigured();

        $privateKey = (string) config('services.imagekit.private_key');

        if ($fileId) {
            $response = Http::withBasicAuth($privateKey, '')
                ->timeout(15)
                ->get(self::API_BASE_URL.'/'.urlencode($fileId).'/details');

            return $response->successful();
        }

        if ($path) {
            return $this->findFileIdByPath($path) !== null;
        }

        return false;
    }

    public function delete(?string $fileId, ?string $path = null): void
    {
        $this->ensureConfigured();

        $resolvedId = $fileId ?: ($path ? $this->findFileIdByPath($path) : null);
        if (!$resolvedId) {
            return;
        }

        $privateKey = (string) config('services.imagekit.private_key');

        $response = Http::withBasicAuth($privateKey, '')
            ->timeout(15)
            ->delete(self::API_BASE_URL.'/'.urlencode($resolvedId));

        if (!$response->successful() && $response->status() !== 404) {
            throw new RuntimeException(
                'ImageKit delete failed (HTTP '.$response->status().').'
            );
        }
    }

    public function deleteLegacyPublic(string $path): void
    {
        if ($path === '' || str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return;
        }

        Storage::disk('public')->delete($this->normalizeStoredPath($path));
    }

    public function publicUrl(?string $path): ?string
    {
        if (!$path) {
            return null;
        }

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://')) {
            return $path;
        }

        $normalized = $this->normalizeStoredPath($path);
        $endpoint = rtrim((string) config('services.imagekit.url_endpoint', ''), '/');

        if ($endpoint === '') {
            return null;
        }

        return $endpoint.'/'.ltrim($normalized, '/');
    }

    private function findFileIdByPath(string $path): ?string
    {
        $normalized = '/'.ltrim($this->normalizeStoredPath($path), '/');
        $name = basename($normalized);
        $folder = dirname($normalized);
        $privateKey = (string) config('services.imagekit.private_key');

        $response = Http::withBasicAuth($privateKey, '')
            ->timeout(15)
            ->get(self::API_BASE_URL, [
                'name' => $name,
                'path' => $folder === '.' ? '/' : $folder,
                'limit' => 1,
            ]);

        if (!$response->successful()) {
            return null;
        }

        $items = $response->json();
        if (is_array($items) && isset($items[0]['fileId'])) {
            return (string) $items[0]['fileId'];
        }

        return null;
    }

    private function normalizeStoredPath(string $path): string
    {
        $path = ltrim($path, '/');

        if (str_starts_with($path, 'storage/')) {
            $path = substr($path, strlen('storage/'));
        }

        if (str_starts_with($path, 'public/')) {
            $path = substr($path, strlen('public/'));
        }

        return $path;
    }
}

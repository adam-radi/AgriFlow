<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function send(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:150'],
            'role' => ['required', 'string', 'max:80'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        $recipient = (string) config('mail.contact_to', 'agriflow2@gmail.com');
        $brevoKey = trim((string) config('services.brevo.key'));
        $resendKey = trim((string) config('services.resend.key'));

        if ($brevoKey !== '') {
            $this->sendViaBrevo($brevoKey, $recipient, $validated);
        } elseif ($resendKey !== '') {
            $this->sendViaResend($resendKey, $recipient, $validated);
        } else {
            Mail::to($recipient)->send(new ContactMessageMail($validated));
        }

        return response()->json([
            'success' => true,
            'message' => 'Message envoyé avec succès.',
        ]);
    }

    private function sendViaBrevo(string $apiKey, string $recipient, array $data): void
    {
        $senderEmail = (string) config('mail.from.address', 'agriflow2@gmail.com');
        $senderName = (string) config('mail.from.name', 'AgriFlow');
        $html = view('emails.contact-message', ['data' => $data])->render();

        $response = Http::withHeaders([
            'api-key' => $apiKey,
            'Accept' => 'application/json',
        ])->timeout(15)->post('https://api.brevo.com/v3/smtp/email', [
            'sender' => ['name' => $senderName, 'email' => $senderEmail],
            'to' => [['email' => $recipient, 'name' => 'AgriFlow']],
            'replyTo' => ['email' => $data['email'], 'name' => $data['name']],
            'subject' => '[AgriFlow Contact] ' . $data['role'] . ' — ' . $data['name'],
            'htmlContent' => $html,
        ]);

        if (!$response->successful()) {
            throw new \RuntimeException('Brevo API error (HTTP ' . $response->status() . ').');
        }
    }

    private function sendViaResend(string $apiKey, string $recipient, array $data): void
    {
        $html = view('emails.contact-message', ['data' => $data])->render();

        $response = Http::withToken($apiKey)
            ->timeout(15)
            ->post('https://api.resend.com/emails', [
                'from' => 'AgriFlow <onboarding@resend.dev>',
                'to' => [$recipient],
                'reply_to' => $data['email'],
                'subject' => '[AgriFlow Contact] ' . $data['role'] . ' — ' . $data['name'],
                'html' => $html,
            ]);

        if (!$response->successful()) {
            throw new \RuntimeException('Resend API error (HTTP ' . $response->status() . ').');
        }
    }
}

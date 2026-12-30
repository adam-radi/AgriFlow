<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageMail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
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

        $recipient = config('mail.contact_to', 'agriflow2@gmail.com');

        Mail::to($recipient)->send(new ContactMessageMail($validated));

        return response()->json([
            'success' => true,
            'message' => 'Message envoyé avec succès.',
        ]);
    }
}

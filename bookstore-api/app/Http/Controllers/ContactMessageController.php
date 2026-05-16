<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactMessageController extends Controller
{
    // -------------------------------------------------------
    // ADMIN: Ambil semua pesan
    // GET /api/admin/contact-messages
    // -------------------------------------------------------
    public function index()
    {
        $messages = ContactMessage::with('user')->latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Get all contact messages',
            'data'    => $messages
        ], 200);
    }

    // -------------------------------------------------------
    // USER: Ambil pesan milik sendiri
    // GET /api/contact-admin/my-messages
    // -------------------------------------------------------
    public function myMessages()
    {
        $user = auth('api')->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 401);
        }

        $messages = ContactMessage::where('user_id', $user->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Get my contact messages',
            'data'    => $messages
        ], 200);
    }

    // -------------------------------------------------------
    // USER: Kirim pesan baru ke admin
    // POST /api/contact-admin
    // -------------------------------------------------------
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:2000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation Error',
                'errors'  => $validator->errors()
            ], 422);
        }

        $user = auth('api')->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 401);
        }

        $message = ContactMessage::create([
            'user_id' => $user->id,
            'subject' => $request->subject,
            'message' => $request->message,
            'status'  => 'pending',
            'is_read' => false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Message sent to admin successfully',
            'data'    => $message
        ], 201);
    }

    // -------------------------------------------------------
    // USER & ADMIN: Detail satu pesan
    // GET /api/contact-admin/{id}
    // GET /api/admin/contact-messages/{id}
    // -------------------------------------------------------
    public function show($id)
    {
        $user = auth('api')->user();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized'
            ], 401);
        }

        $message = ContactMessage::with('user')->find($id);

        if (!$message) {
            return response()->json([
                'success' => false,
                'message' => 'Resource not found!'
            ], 404);
        }

        // Hanya pemilik pesan atau admin yang boleh akses
        if ($user->role !== 'admin' && $message->user_id !== $user->id) {
            return response()->json([
                'success' => false,
                'message' => 'Forbidden'
            ], 403);
        }

        // Kalau admin yang buka, otomatis tandai sudah dibaca
        if ($user->role === 'admin' && !$message->is_read) {
            $message->update([
                'is_read' => true,
                'status'  => 'read',
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Get contact message detail',
            'data'    => $message
        ], 200);
    }

    // -------------------------------------------------------
    // ADMIN: Balas pesan user
    // POST /api/admin/contact-messages/{id}/reply
    // -------------------------------------------------------
    public function reply(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'admin_reply' => 'required|string|max:2000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation Error',
                'errors'  => $validator->errors()
            ], 422);
        }

        $message = ContactMessage::find($id);

        if (!$message) {
            return response()->json([
                'success' => false,
                'message' => 'Resource not found!'
            ], 404);
        }

        $message->update([
            'admin_reply' => $request->admin_reply,
            'replied_at'  => now(),
            'status'      => 'replied',
            'is_read'     => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Reply sent successfully',
            'data'    => $message
        ], 200);
    }

    // -------------------------------------------------------
    // ADMIN: Tandai pesan sebagai sudah dibaca (tanpa reply)
    // PUT /api/admin/contact-messages/{id}/read
    // -------------------------------------------------------
    public function markAsRead($id)
    {
        $message = ContactMessage::find($id);

        if (!$message) {
            return response()->json([
                'success' => false,
                'message' => 'Resource not found!'
            ], 404);
        }

        $message->update([
            'is_read' => true,
            'status'  => 'read',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Contact message marked as read',
            'data'    => $message
        ], 200);
    }
}

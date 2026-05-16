<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    // GET /api/cart
    public function index()
    {
        $carts = Cart::with(['book.author', 'book.genre'])
            ->where('user_id', Auth::id())
            ->get();

        return response()->json($carts);
    }

    public function store(Request $request)
{
    $request->validate([
        'book_id'  => 'required|exists:books,id',
        'quantity' => 'required|integer|min:1',
    ]);

    $cart = Cart::where('user_id', Auth::id())
                ->where('book_id', $request->book_id)
                ->first();

    if ($cart) {
        // Buku sudah ada di cart → tambah quantity
        $cart->increment('quantity', $request->quantity);
    } else {
        // Buku belum ada → buat baru
        $cart = Cart::create([
            'user_id'  => Auth::id(),
            'book_id'  => $request->book_id,
            'quantity' => $request->quantity,
        ]);
    }

    return response()->json($cart->load('book.author'), 201);
}

    // DELETE /api/cart/{id}
    public function destroy($id)
    {
        $cart = Cart::where('id', $id)->where('user_id', Auth::id())->firstOrFail();
        $cart->delete();

        return response()->json(['message' => 'Item dihapus dari keranjang.']);
    }

    // DELETE /api/cart  — kosongkan semua
    public function clear()
    {
        Cart::where('user_id', Auth::id())->delete();

        return response()->json(['message' => 'Keranjang dikosongkan.']);
    }
}

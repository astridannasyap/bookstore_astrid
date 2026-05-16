<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Book;
use App\Models\Cart;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Midtrans\Config;
use Midtrans\Snap;

class TransactionController extends Controller
{
    public function __construct()
    {
        Config::$serverKey    = config('midtrans.server_key');
        Config::$isProduction = config('midtrans.is_production');
        Config::$isSanitized  = true;
        Config::$is3ds        = true;
        Config::$curlOptions  = [
            CURLOPT_SSL_VERIFYHOST => 0,
            CURLOPT_SSL_VERIFYPEER => false,
            CURLOPT_HTTPHEADER     => [],
        ];
    }


    public function buyNow(Request $request)
    {
        $request->validate([
            'book_id'  => 'required|exists:books,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $book  = Book::findOrFail($request->book_id);
        $user  = Auth::user();
        $qty   = $request->quantity;
        $total = $book->price * $qty;

        if ($book->stock < $qty) {
            return response()->json(['message' => 'Stok buku tidak mencukupi.'], 422);
        }

        DB::beginTransaction();
        try {
            $transaction = Transaction::create([
                'order_number'   => Transaction::generateOrderNumber(),
                'customer_id'    => $user->id,
                'book_id'        => $book->id,
                'total_amount'   => $total,
                'payment_method' => 'midtrans',
                'payment_status' => 'pending',
            ]);

            $snapToken = $this->createSnapToken($transaction, $user, [
                [
                    'id'       => (string) $book->id,
                    'price'    => (int) $book->price,
                    'quantity' => $qty,
                    'name'     => $book->title,
                ],
            ]);

            $transaction->update(['snap_token' => $snapToken]);

            DB::commit();

            return response()->json([
                'snap_token'   => $snapToken,
                'order_number' => $transaction->order_number,
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Gagal membuat transaksi: ' . $e->getMessage()], 500);
        }
    }
    
    //  CUSTOMER: Checkout dari Cart
    public function checkoutCart(Request $request)
    {
        $user  = Auth::user();
        $carts = Cart::with('book')->where('user_id', $user->id)->get();

        if ($carts->isEmpty()) {
            return response()->json(['message' => 'Keranjang kosong.'], 422);
        }

        // Validasi stok semua item
        foreach ($carts as $cart) {
            if ($cart->book->stock < $cart->quantity) {
                return response()->json([
                    'message' => "Stok buku \"{$cart->book->title}\" tidak mencukupi.",
                ], 422);
            }
        }

        $cartItems = $carts->map(fn($c) => [
            'id'       => $c->book_id,
            'title'    => $c->book->title,
            'price'    => (float) $c->book->price,
            'quantity' => $c->quantity,
            'subtotal' => (float) $c->book->price * $c->quantity,
            'cover_photo' => $c->book->cover_photo,
        ])->toArray();

        $total = collect($cartItems)->sum('subtotal');

        // Item untuk Midtrans
        $itemDetails = collect($cartItems)->map(fn($item) => [
            'id'       => (string) $item['id'],
            'price'    => (int) $item['price'],
            'quantity' => $item['quantity'],
            'name'     => $item['title'],
        ])->toArray();

        DB::beginTransaction();
        try {
            $transaction = Transaction::create([
                'order_number'   => Transaction::generateOrderNumber(),
                'customer_id'    => $user->id,
                'book_id'        => null,
                'cart_items'     => $cartItems,
                'total_amount'   => $total,
                'payment_method' => 'midtrans',
                'payment_status' => 'pending',
            ]);

            $snapToken = $this->createSnapToken($transaction, $user, $itemDetails);
            $transaction->update(['snap_token' => $snapToken]);

            // Hapus cart setelah checkout
            Cart::where('user_id', $user->id)->delete();

            DB::commit();

            return response()->json([
                'snap_token'   => $snapToken,
                'order_number' => $transaction->order_number,
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => 'Gagal checkout: ' . $e->getMessage()], 500);
        }
    }


   public function notification(Request $request)
{
    Log::info('MIDTRANS CALLBACK', $request->all());

    $orderId = $request->order_id;
    $transactionStatus = $request->transaction_status;
    $fraudStatus = $request->fraud_status;

    $transaction = Transaction::where('order_number', $orderId)->first();

    if (!$transaction) {
        return response()->json([
            'message' => 'Transaction not found'
        ], 404);
    }

    if (
        $transactionStatus == 'capture' ||
        $transactionStatus == 'settlement'
    ) {
        $transaction->payment_status = 'paid';
    } elseif (
        $transactionStatus == 'deny' ||
        $transactionStatus == 'cancel'
    ) {
        $transaction->payment_status = 'failed';
    } elseif ($transactionStatus == 'expire') {
        $transaction->payment_status = 'expired';
    } else {
        $transaction->payment_status = 'pending';
    }

    $transaction->save();

    return response()->json([
        'message' => 'OK'
    ]);
}

    // ─────────────────────────────────────────────────────────────
    //  CUSTOMER: Riwayat Transaksi
    // ─────────────────────────────────────────────────────────────
    public function myTransactions()
    {
        $transactions = Transaction::with('book')
            ->where('customer_id', Auth::id())
            ->latest()
            ->get();

        return response()->json($transactions);
    }

    // ─────────────────────────────────────────────────────────────
    //  ADMIN: Semua Transaksi
    // ─────────────────────────────────────────────────────────────
    public function adminIndex()
    {
        $transactions = Transaction::with(['customer', 'book'])
            ->latest()
            ->get();

        return response()->json($transactions);
    }

    // ─────────────────────────────────────────────────────────────
    //  Private helpers
    // ─────────────────────────────────────────────────────────────
    private function createSnapToken(Transaction $transaction, $user, array $itemDetails): string
    {
        $params = [
            'transaction_details' => [
                'order_id'     => $transaction->order_number,
                'gross_amount' => (int) $transaction->total_amount,
            ],
            'customer_details' => [
                'first_name' => $user->name,
                'email'      => $user->email,
            ],
            'item_details' => $itemDetails,
        ];

        return Snap::getSnapToken($params);
    }

    private function reduceStock(Transaction $transaction): void
    {
        if ($transaction->book_id) {
            // Single book
            $transaction->book?->decrement(
                'stock',
                $transaction->total_amount > 0 && $transaction->book->price > 0
                    ? (int) round($transaction->total_amount / $transaction->book->price)
                    : 1
            );
        } elseif (!empty($transaction->cart_items)) {
            foreach ($transaction->cart_items as $item) {
                Book::where('id', $item['id'])->decrement('stock', $item['quantity']);
            }
        }
    }
}

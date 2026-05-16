<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_number',
        'customer_id',
        'book_id',
        'cart_items',
        'total_amount',
        'payment_method',
        'payment_status',
        'snap_token',
        'midtrans_order_id',
    ];

    protected $casts = [
        'cart_items'   => 'array',
        'total_amount' => 'decimal:2',
    ];

    // ── Relationships ────────────────────────────────────────────

    public function customer()
    {
        return $this->belongsTo(User::class, 'customer_id');
    }

    public function book()
    {
        return $this->belongsTo(Book::class);
    }

    // ── Helpers ──────────────────────────────────────────────────

    /**
     * Generate unique order number  e.g.  TRX-20260421-A3F9
     */
    public static function generateOrderNumber(): string
    {
        do {
            $number = 'TRX-' . date('Ymd') . '-' . strtoupper(substr(uniqid(), -4));
        } while (self::where('order_number', $number)->exists());

        return $number;
    }
}

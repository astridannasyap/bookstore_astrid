<?php


use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\AuthorController;
use App\Http\Controllers\GenreController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\UserController;

// 🔐 Auth
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->name('login');

// 🌐 Public
Route::apiResource('/books', BookController::class)->only(['index', 'show']);
Route::get('/genres', [GenreController::class, 'index']);
Route::get('/genres/{id}', [GenreController::class, 'show']);
Route::get('/authors', [AuthorController::class, 'index']);
Route::get('/authors/{id}', [AuthorController::class, 'show']);

// 👤 User authenticated (customer)
Route::middleware(['auth:api'])->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // Cart
    Route::get('/cart', [CartController::class, 'index']);
    Route::post('/cart', [CartController::class, 'store']);
    Route::delete('/cart/clear', [CartController::class, 'clear']);
    Route::delete('/cart/{id}', [CartController::class, 'destroy']);

    // Transactions
    Route::post('/transactions/buy-now', [TransactionController::class, 'buyNow']);
    Route::post('/transactions/checkout-cart', [TransactionController::class, 'checkoutCart']);
    Route::get('/transactions/my', [TransactionController::class, 'myTransactions']);

    // 📩 Contact admin — aksi dari sisi USER
    Route::post('/contact-admin', [ContactMessageController::class, 'store']);
    Route::get('/contact-admin/my-messages', [ContactMessageController::class, 'myMessages']);
    Route::get('/contact-admin/{id}', [ContactMessageController::class, 'show']);
});

// 🔒 Admin only
Route::middleware(['auth:api', 'role:admin'])->group(function () {

    Route::get('/users', [UserController::class, 'index']);

    Route::get('/admin/transactions', [TransactionController::class, 'adminIndex']);
    Route::get('/admin/transactions/{id}', [TransactionController::class, 'show']);
    Route::post('/admin/transactions', [TransactionController::class, 'store']);

    // Buku — admin CRUD
    Route::post('/books', [BookController::class, 'store']);
    Route::put('/books/{id}', [BookController::class, 'update']);
    Route::delete('/books/{id}', [BookController::class, 'destroy']);

    // Genre — admin CRUD
    Route::post('/genres', [GenreController::class, 'store']);
    Route::put('/genres/{id}', [GenreController::class, 'update']);
    Route::delete('/genres/{id}', [GenreController::class, 'destroy']);

    // Author — admin CRUD
    Route::post('/authors', [AuthorController::class, 'store']);
    Route::put('/authors/{id}', [AuthorController::class, 'update']);
    Route::delete('/authors/{id}', [AuthorController::class, 'destroy']);

    // Orders — admin
    Route::get('/admin/orders', [TransactionController::class, 'allOrders']);

    // 📩 Contact messages — aksi dari sisi ADMIN
    Route::get('/admin/contact-messages', [ContactMessageController::class, 'index']);
    Route::get('/admin/contact-messages/{id}', [ContactMessageController::class, 'show']);
    Route::put('/admin/contact-messages/{id}/read', [ContactMessageController::class, 'markAsRead']);
    Route::post('/admin/contact-messages/{id}/reply', [ContactMessageController::class, 'reply']); // ✅ BARU
});

Route::post('/midtrans/notification', [TransactionController::class, 'notification']);

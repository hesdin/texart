<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'Shop/Index')->name('home');
Route::inertia('/shop', 'Shop/Shop')->name('shop.index');
Route::get('/shop/{slug}', function (string $slug) {
    return Inertia::render('Shop/ProductDetail', ['slug' => $slug]);
})->where('slug', '[a-z0-9-]+')->name('shop.show');
Route::inertia('/wishlist', 'Shop/Wishlist')->name('wishlist');
Route::inertia('/help', 'Shop/Help')->name('help');
Route::inertia('/new-in', 'Shop/NewIn')->name('new-in');
Route::inertia('/our-story', 'Shop/OurStory')->name('our-story');
Route::inertia('/journal', 'Shop/Journal')->name('journal');
Route::get('/journal/{slug}', function (string $slug) {
    return Inertia::render('Shop/JournalDetail', ['slug' => $slug]);
})->where('slug', '[a-z0-9-]+')->name('journal.show');
Route::inertia('/bag', 'Shop/Bag')->name('bag');
Route::inertia('/checkout', 'Shop/Checkout')->name('checkout');
Route::inertia('/order-success', 'Shop/OrderSuccess')->name('order.success');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'Dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';

<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/store/{business}', function ($business) {
    return Inertia::render('store/[business]', [
        'business' => $business,
    ]);
})->name('store.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    
    Route::get('users', function () {
        return Inertia::render('users');
    })->name('users');
    
    Route::get('menu', function () {
        return Inertia::render('menu');
    })->name('menu');
    
    Route::get('sales-report', function () {
        return Inertia::render('sales-report');
    })->name('sales-report');
    
    Route::get('orders', function () {
        return Inertia::render('orders');
    })->name('orders');
});

require __DIR__.'/settings.php';

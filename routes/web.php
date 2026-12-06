<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return Inertia::render('Dashboard');
})->name('dashboard');

Route::get('/kategori', fn () => Inertia::render('Kategori/Index'))->name('kategori.index');
Route::get('/perangkat', fn () => Inertia::render('Perangkat/Index'))->name('perangkat.index');
Route::get('/perangkat-aktif', fn () => Inertia::render('PerangkatAktif/Index'))->name('perangkat-aktif.index');
Route::get('/pemakaian', fn () => Inertia::render('Pemakaian/Index'))->name('pemakaian.index');
Route::get('/ulasan', fn () => Inertia::render('Ulasan/Index'))->name('ulasan.index');
Route::get('/laporan', fn () => Inertia::render('Laporan/Index'))->name('laporan.index');
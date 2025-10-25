<?php

use App\Http\Controllers\FoodAppController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');


Route::resource('/food', FoodAppController::class);
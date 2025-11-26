<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MovieController;

Route::get('/movies', [MovieController::class, 'index']);   // 検索
Route::get('/movies/{id}', [MovieController::class, 'show']); // 詳細


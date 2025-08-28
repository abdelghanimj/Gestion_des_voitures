<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\LocationController;
use App\Http\Controllers\MarqueController;
use App\Http\Controllers\VoitureController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->get('/user', [AuthController::class, 'user']);
Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);




Route::resource('/marques',MarqueController::class);
Route::resource('/voitures',VoitureController::class);
Route::resource('/reservations',LocationController::class);

//
Route::get('/voitureCount',[VoitureController::class,'nemuration']);
Route::resource('/clients',ClientController::class);
Route::get('/clientsCount',[ClientController::class,'counteur']);
Route::get('/reservations/count',[LocationController::class,'nemuration']);
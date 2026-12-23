<?php

use Illuminate\Support\Facades\Route;
use Plugin\InviteDelete\Controllers\InviteDeleteController;

require_once __DIR__ . '/../Controllers/InviteDeleteController.php';

Route::middleware(['api', 'user'])->group(function () {
    Route::post('/api/v1/user/invite/delete', [InviteDeleteController::class, 'delete']);
    Route::get('/api/v1/user/session/active', [InviteDeleteController::class, 'activeSessions']);
    Route::post('/api/v1/user/session/revoke-others', [InviteDeleteController::class, 'revokeOtherSessions']);
});

<?php

use Hci\LaravelGo\Http\Controllers\GoProxyController;
use Illuminate\Support\Facades\Route;

$prefix = trim((string) config('hci-go.proxy_prefix', 'hci/go'), '/');

Route::prefix($prefix)->group(function () {
    Route::get('hci/demo', [GoProxyController::class, 'demo'])->name('hci.go.demo');
    Route::post('hci/demo/mode', [GoProxyController::class, 'mode'])->name('hci.go.mode');
    Route::post('hci/demo/arm', [GoProxyController::class, 'arm'])->name('hci.go.arm');
    Route::post('hci/demo/capture', [GoProxyController::class, 'capture'])->name('hci.go.capture');
});

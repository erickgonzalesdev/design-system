<?php

use Hci\LaravelRust\Http\Controllers\RustProxyController;
use Illuminate\Support\Facades\Route;

$prefix = trim((string) config('hci-rust.proxy_prefix', 'hci/rust'), '/');

Route::prefix($prefix)->group(function () {
    Route::get('hci/demo', [RustProxyController::class, 'demo'])->name('hci.rust.demo');
    Route::post('hci/demo/mode', [RustProxyController::class, 'mode'])->name('hci.rust.mode');
    Route::post('hci/demo/arm', [RustProxyController::class, 'arm'])->name('hci.rust.arm');
    Route::post('hci/demo/capture', [RustProxyController::class, 'capture'])->name('hci.rust.capture');
});

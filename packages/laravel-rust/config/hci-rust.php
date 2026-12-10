<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Rust HCI fragment server
    |--------------------------------------------------------------------------
    |
    | Base URL of the Rust axum process from packages/rust. Laravel proxies
    | HTMX calls so the browser stays same-origin.
    |
    */
    'base_url' => env('HCI_RUST_URL', 'http://127.0.0.1:8081'),

    'proxy_prefix' => env('HCI_RUST_PROXY_PREFIX', 'hci/rust'),

    'timeout' => (float) env('HCI_RUST_TIMEOUT', 3),
];

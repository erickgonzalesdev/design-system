<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Go HCI fragment server
    |--------------------------------------------------------------------------
    |
    | Base URL of the Go net/http (or PocketBase) process that mounts
    | hci.MountStatic + hci.MountDemoStrip. Laravel proxies HTMX calls so the
    | browser stays same-origin.
    |
    */
    'base_url' => env('HCI_GO_URL', 'http://127.0.0.1:8080'),

    /*
    |--------------------------------------------------------------------------
    | Proxy prefix
    |--------------------------------------------------------------------------
    */
    'proxy_prefix' => env('HCI_GO_PROXY_PREFIX', 'hci/go'),

    /*
    |--------------------------------------------------------------------------
    | Timeout (seconds)
    |--------------------------------------------------------------------------
    */
    'timeout' => (float) env('HCI_GO_TIMEOUT', 3),
];

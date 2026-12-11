<?php

namespace Hci\LaravelRust;

use Hci\LaravelRust\View\Components\RustStrip;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class HciLaravelRustServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/hci-rust.php', 'hci-rust');

        $this->app->singleton(RustFragmentClient::class, function ($app) {
            return new RustFragmentClient(
                rtrim((string) config('hci-rust.base_url'), '/'),
                (float) config('hci-rust.timeout', 3),
            );
        });
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'hci-rust');
        $this->loadRoutesFrom(__DIR__.'/../routes/hci-rust.php');

        Blade::component('hci-rust-strip', RustStrip::class);

        $this->publishes([
            __DIR__.'/../config/hci-rust.php' => config_path('hci-rust.php'),
        ], 'hci-rust-config');
    }
}

<?php

namespace Hci\LaravelGo;

use Hci\LaravelGo\View\Components\GoStrip;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class HciLaravelGoServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/hci-go.php', 'hci-go');

        $this->app->singleton(GoFragmentClient::class, function ($app) {
            return new GoFragmentClient(
                rtrim((string) config('hci-go.base_url'), '/'),
                (float) config('hci-go.timeout', 3),
            );
        });
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'hci-go');
        $this->loadRoutesFrom(__DIR__.'/../routes/hci-go.php');

        Blade::component('hci-go-strip', GoStrip::class);

        $this->publishes([
            __DIR__.'/../config/hci-go.php' => config_path('hci-go.php'),
        ], 'hci-go-config');
    }
}

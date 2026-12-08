<?php

namespace Hci\DesignSystem;

use Hci\DesignSystem\View\Components\Button;
use Hci\DesignSystem\View\Components\Label;
use Hci\DesignSystem\View\Components\Panel;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\ServiceProvider;

class HciDesignSystemServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'hci');

        Blade::component('hci-button', Button::class);
        Blade::component('hci-panel', Panel::class);
        Blade::component('hci-label', Label::class);

        $this->publishes([
            __DIR__.'/../resources/css' => public_path('vendor/hci'),
            __DIR__.'/../config/hci.php' => config_path('hci.php'),
        ], 'hci-assets');

        if (class_exists(\Livewire\Livewire::class)) {
            \Livewire\Livewire::component(
                'hci.demo-strip',
                \Hci\DesignSystem\Livewire\DemoStrip::class
            );
        }
    }

    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/hci.php', 'hci');
    }
}

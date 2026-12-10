<?php

namespace Hci\LaravelGo\View\Components;

use Hci\LaravelGo\GoFragmentClient;
use Illuminate\View\Component;
use Illuminate\View\View;
use Throwable;

class GoStrip extends Component
{
    public string $html;

    public ?string $error = null;

    public function __construct(GoFragmentClient $client)
    {
        try {
            $raw = $client->get('/hci/demo');
            $prefix = (string) config('hci-go.proxy_prefix', 'hci/go');
            $this->html = $client->rewriteFragment($raw, $prefix);
        } catch (Throwable $e) {
            $this->html = '';
            $this->error = $e->getMessage();
        }
    }

    public function render(): View
    {
        return view('hci-go::components.go-strip');
    }
}

<?php

namespace Hci\LaravelRust\View\Components;

use Hci\LaravelRust\RustFragmentClient;
use Illuminate\View\Component;
use Illuminate\View\View;
use Throwable;

class RustStrip extends Component
{
    public string $html;

    public ?string $error = null;

    public function __construct(RustFragmentClient $client)
    {
        try {
            $raw = $client->get('/hci/demo');
            $prefix = (string) config('hci-rust.proxy_prefix', 'hci/rust');
            $this->html = $client->rewriteFragment($raw, $prefix);
        } catch (Throwable $e) {
            $this->html = '';
            $this->error = $e->getMessage();
        }
    }

    public function render(): View
    {
        return view('hci-rust::components.rust-strip');
    }
}

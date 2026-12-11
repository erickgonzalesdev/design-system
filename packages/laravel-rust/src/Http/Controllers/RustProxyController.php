<?php

namespace Hci\LaravelRust\Http\Controllers;

use Hci\LaravelRust\RustFragmentClient;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Routing\Controller;

class RustProxyController extends Controller
{
    public function __construct(protected RustFragmentClient $client)
    {
    }

    public function demo(Request $request): Response
    {
        return $this->html($this->client->get('/hci/demo', $request->query()));
    }

    public function mode(Request $request): Response
    {
        return $this->html($this->client->post('/hci/demo/mode', [
            'mode' => (string) $request->query('mode', ''),
        ]));
    }

    public function arm(): Response
    {
        return $this->html($this->client->post('/hci/demo/arm'));
    }

    public function capture(): Response
    {
        return $this->html($this->client->post('/hci/demo/capture'));
    }

    protected function html(string $body): Response
    {
        $prefix = (string) config('hci-rust.proxy_prefix', 'hci/rust');
        $rewritten = $this->client->rewriteFragment($body, $prefix);

        return response($rewritten, 200)->header('Content-Type', 'text/html; charset=UTF-8');
    }
}

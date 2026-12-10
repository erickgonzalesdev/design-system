<?php

namespace Hci\LaravelGo\Http\Controllers;

use Hci\LaravelGo\GoFragmentClient;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Routing\Controller;

class GoProxyController extends Controller
{
    public function __construct(protected GoFragmentClient $client)
    {
    }

    public function demo(Request $request): Response
    {
        $html = $this->client->get('/hci/demo', $request->query());

        return $this->html($html);
    }

    public function mode(Request $request): Response
    {
        $html = $this->client->post('/hci/demo/mode', [
            'mode' => (string) $request->query('mode', ''),
        ]);

        return $this->html($html);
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
        $prefix = (string) config('hci-go.proxy_prefix', 'hci/go');
        $rewritten = $this->client->rewriteFragment($body, $prefix);

        return response($rewritten, 200)->header('Content-Type', 'text/html; charset=UTF-8');
    }
}

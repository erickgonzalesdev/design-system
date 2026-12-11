<?php

namespace Hci\LaravelGo;

use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class GoFragmentClient
{
    public function __construct(
        protected string $baseUrl,
        protected float $timeout = 3.0,
    ) {
    }

    public function baseUrl(): string
    {
        return $this->baseUrl;
    }

    protected function http(): PendingRequest
    {
        return Http::baseUrl($this->baseUrl)
            ->timeout($this->timeout)
            ->accept('text/html')
            ->withHeaders(['X-HCI-Bridge' => 'laravel-go']);
    }

    public function get(string $path, array $query = []): string
    {
        $response = $this->http()->get($path, $query);
        $this->throwIfFailed($response->status(), $response->body(), 'GET', $path);

        return $response->body();
    }

    public function post(string $path, array $query = [], array $body = []): string
    {
        $response = $this->http()->asForm()->post(
            $this->withQuery($path, $query),
            $body
        );
        $this->throwIfFailed($response->status(), $response->body(), 'POST', $path);

        return $response->body();
    }

    public function rewriteFragment(string $html, string $proxyPrefix): string
    {
        $prefix = '/'.trim($proxyPrefix, '/');

        // Point HTMX actions at the Laravel proxy instead of the Go origin.
        $html = preg_replace(
            '#\b(hx-(?:get|post))="(/hci/demo[^"]*)"#i',
            '$1="'.$prefix.'$2"',
            $html
        ) ?? $html;

        // Static CSS may still be served by Go; leave absolute /hci/static alone
        // or rewrite if you publish CSS only through Laravel.
        return $html;
    }

    protected function withQuery(string $path, array $query): string
    {
        if ($query === []) {
            return $path;
        }

        return $path.(str_contains($path, '?') ? '&' : '?').http_build_query($query);
    }

    protected function throwIfFailed(int $status, string $body, string $method, string $path): void
    {
        if ($status >= 200 && $status < 300) {
            return;
        }

        throw new RuntimeException(sprintf(
            'HCI Go fragment %s %s failed (%d): %s',
            $method,
            $path,
            $status,
            mb_substr(trim(strip_tags($body)), 0, 200)
        ));
    }
}

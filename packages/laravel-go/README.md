# HCI Design System — Laravel ↔ Go

Laravel bridge that embeds HCI **Go + HTMX** fragments behind a same-origin proxy.

Use when Laravel owns the page shell and a Go process (`packages/go`) serves instrument HTML partials.

## Install

Path repo (alongside `hci/design-system`):

```json
{
  "repositories": [
    { "type": "path", "url": "../design-system/packages/laravel" },
    { "type": "path", "url": "../design-system/packages/laravel-go" }
  ],
  "require": {
    "hci/design-system": "*",
    "hci/laravel-go": "*"
  }
}
```

```bash
php artisan vendor:publish --tag=hci-assets
php artisan vendor:publish --tag=hci-go-config
```

`.env`:

```env
HCI_GO_URL=http://127.0.0.1:8080
```

Start the Go example:

```bash
cd packages/go/examples/server && go run .
```

## Blade

```blade
@include('hci::styles')
<script src="https://unpkg.com/htmx.org@2.0.4"></script>

<x-hci-go-strip />
```

HTMX posts hit `/hci/go/hci/demo/*` on Laravel; the bridge forwards to Go and rewrites `hx-*` URLs.

## Proxy routes

| Laravel | Go |
| --- | --- |
| `GET /hci/go/hci/demo` | `GET /hci/demo` |
| `POST /hci/go/hci/demo/mode` | `POST /hci/demo/mode` |
| `POST /hci/go/hci/demo/arm` | `POST /hci/demo/arm` |
| `POST /hci/go/hci/demo/capture` | `POST /hci/demo/capture` |

## Rules

Same HCI constraints: pure black, radius 0, Geist first, visible state only.

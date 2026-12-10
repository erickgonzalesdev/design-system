# HCI Design System — Laravel ↔ Rust

Laravel bridge that embeds HCI **Rust + HTMX** fragments behind a same-origin proxy.

## Install

```json
{
  "repositories": [
    { "type": "path", "url": "../design-system/packages/laravel" },
    { "type": "path", "url": "../design-system/packages/laravel-rust" }
  ],
  "require": {
    "hci/design-system": "*",
    "hci/laravel-rust": "*"
  }
}
```

```bash
php artisan vendor:publish --tag=hci-assets
php artisan vendor:publish --tag=hci-rust-config
```

`.env`:

```env
HCI_RUST_URL=http://127.0.0.1:8081
```

Start the Rust example:

```bash
cd packages/rust/examples/server && cargo run
```

## Blade

```blade
@include('hci::styles')
<script src="https://unpkg.com/htmx.org@2.0.4"></script>

<x-hci-rust-strip />
```

## Proxy routes

| Laravel | Rust |
| --- | --- |
| `GET /hci/rust/hci/demo` | `GET /hci/demo` |
| `POST /hci/rust/hci/demo/mode` | `POST /hci/demo/mode` |
| `POST /hci/rust/hci/demo/arm` | `POST /hci/demo/arm` |
| `POST /hci/rust/hci/demo/capture` | `POST /hci/demo/capture` |

## Rules

Same HCI constraints: pure black, radius 0, Geist first, visible state only.

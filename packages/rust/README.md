# HCI Design System — Rust + HTMX

Rust crate with embedded CSS, HTML fragment helpers, and Axum HTMX demo routes.
API mirrors `packages/go` so the Laravel ↔ Rust bridge can stay thin.

## Quick server

```bash
# from monorepo root
npm run tokens
cd packages/rust
cargo run --example server
# http://127.0.0.1:8081
```

## Library usage

```rust
use axum::Router;
use hci::{mount, DemoStripState};

let app = mount(Router::new(), DemoStripState::new());
```

Fragment routes (same as Go):

| Method | Path |
| --- | --- |
| GET | `/hci/demo` |
| POST | `/hci/demo/mode?mode=EDIT` |
| POST | `/hci/demo/arm` |
| POST | `/hci/demo/capture` |
| GET | `/hci/static/tokens.css` |
| GET | `/hci/static/components.css` |

## Laravel

Use [`packages/laravel-rust`](../laravel-rust/README.md) to embed these fragments in a Laravel page via `<x-hci-rust-strip />`.

## Rules

- Backgrounds `#000000` only — no gray fills / gradient backgrounds
- `border-radius: 0`
- Geist first; Instrument Serif almost never

## Sync from tokens

```bash
npm run tokens
```

Refreshes `static/{tokens,components}.css`.

# HCI Design System

Shared visual language for the HCI suite across **Qt**, **React**, **Rails + Hotwire**, **SvelteKit**, **Laravel + Livewire**, **Go + HTMX / PocketBase**, **Rust + HTMX**, plus **Laravel ↔ Go** and **Laravel ↔ Rust** bridges.

Brutalist / Swiss instrument aesthetic: sharp geometry, saturated signal colors, high information density.

## Quick start

```bash
npm install
npm run tokens    # regenerate CSS / TS / QSS / framework assets from tokens/hci.tokens.json
npm run demo      # http://localhost:5173 — Workstation + Tokens views
```

## Repository layout

| Path | Purpose |
| --- | --- |
| `tokens/hci.tokens.json` | **Source of truth** for color, type, space, and geometry |
| `packages/css` | Tokens + shared `.hci-*` chrome (`@hci/css`) |
| `packages/react` | React tokens + thin primitives (`@hci/react`) |
| `packages/svelte` | Svelte 5 / SvelteKit primitives (`@hci/svelte`) |
| `packages/rails` | Rails engine: helpers, ERB, Stimulus |
| `packages/laravel` | Laravel package: Blade + Livewire |
| `packages/laravel-go` | Laravel bridge to Go HTMX fragments |
| `packages/laravel-rust` | Laravel bridge to Rust HTMX fragments |
| `packages/go` | Go templates, HTMX handlers, PocketBase notes |
| `packages/rust` | Rust Axum HTMX fragment server |
| `qt/` | Generated `hci.qss` + `hci.palette.json` for Qt |
| `demo/` | Token gallery / language proof |
| `CONTEXT.md` | Design rules for implementers |
| `scripts/generate-tokens.mjs` | JSON → CSS / TS / framework assets / QSS |

## Stack guides

- **React** — `packages/react`
- **SvelteKit** — [`packages/svelte/README.md`](packages/svelte/README.md)
- **Rails + Hotwire** — [`packages/rails/README.md`](packages/rails/README.md)
- **Laravel + Livewire** — [`packages/laravel/README.md`](packages/laravel/README.md)
- **Laravel ↔ Go** — [`packages/laravel-go/README.md`](packages/laravel-go/README.md)
- **Laravel ↔ Rust** — [`packages/laravel-rust/README.md`](packages/laravel-rust/README.md)
- **Go + HTMX / PocketBase** — [`packages/go/README.md`](packages/go/README.md)
- **Rust + HTMX** — [`packages/rust/README.md`](packages/rust/README.md)
- **Qt** — [`qt/README.md`](qt/README.md)

## Principles

- **HCI-first.** Density and clarity for modal keyboard + mouse chording.
- **Brutalist / Swiss.** Sharp geometry; no decoration without information.
- **Functionalist.** Form follows function.
- **One language.** Same token roles across every stack.

## Constraints

- No rounded corners (`radius: 0`).
- Pure black backgrounds only (`#000000`) — no gray fills, no gradient backgrounds.
- No soft or pastel colors.
- Typography: **Geist** (sans) and **Geist Mono** (data). **Instrument Serif** only if strictly necessary.
- Dark theme only (for now).

## Status

v0.1 — concrete tokens plus thin primitives / bridges for the stacks above. Not a full component library.

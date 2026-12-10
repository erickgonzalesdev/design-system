# Design System Context

Primary context file for AI and human implementers. Load this when working on UI in any HCI stack.

## Core Rules

1. No rounded corners. All geometry is sharp (`border-radius: 0`).
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. Sans-serif: **Geist**. Mono: **Geist Mono**. Serif: **Instrument Serif** only when strictly necessary — default UI never uses it.
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. The same tokens and visual rules must be expressible across Qt, React, Rails/Hotwire, SvelteKit, Laravel/Livewire, Go/HTMX/PocketBase, Rust/HTMX, and the Laravel↔Go / Laravel↔Rust bridges.
6. **Edit `tokens/hci.tokens.json`, then run `npm run tokens`.** Do not hand-edit generated CSS/QSS/TS.
7. Backgrounds are pure black (`#000000`) only. No gray fills. No gradient backgrounds. Separate regions with borders and signal color.

## Source of truth

| Artifact | Role |
| --- | --- |
| `tokens/hci.tokens.json` | Canonical token values |
| `packages/css` | CSS variables + `.hci-*` chrome |
| `packages/react` / `packages/svelte` | JS UI primitives |
| `packages/rails` / `packages/laravel` | Server-rendered helpers |
| `packages/go` / `packages/rust` | HTMX fragment servers |
| `packages/laravel-go` / `packages/laravel-rust` | Laravel same-origin proxies to Go/Rust |
| `qt/` | Qt QSS + palette |

## Stack sketches

### Laravel ↔ Go
```blade
<x-hci-go-strip />
```
```env
HCI_GO_URL=http://127.0.0.1:8080
```

### Laravel ↔ Rust
```blade
<x-hci-rust-strip />
```
```env
HCI_RUST_URL=http://127.0.0.1:8081
```

### Rust + HTMX
```bash
cd packages/rust && cargo run --example server
```

### Go + HTMX
```bash
cd packages/go/examples/server && go run .
```

## Non-goals (for now)

- Full component library
- Light theme
- Rounded or soft aesthetic
- Gray or elevated panel fills
- Gradient backgrounds
- Routine use of Instrument Serif

Update this file when tokens or implementation patterns change.

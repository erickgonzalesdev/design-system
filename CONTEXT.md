# Design System Context

Primary context file for AI and human implementers. Load this when working on UI in any HCI stack.

## Core Rules

1. No rounded corners. All geometry is sharp (`border-radius: 0`).
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. Sans-serif: **Geist**. Mono: **Geist Mono**. Serif: **Instrument Serif** only when strictly necessary — default UI never uses it.
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. The same tokens and visual rules must be expressible in Qt, React, Rails/Hotwire, SvelteKit, Laravel/Livewire, and Go/HTMX/PocketBase.
6. **Edit `tokens/hci.tokens.json`, then run `npm run tokens`.** Do not hand-edit generated CSS/QSS/TS.
7. Backgrounds are pure black (`#000000`) only. No gray fills. No gradient backgrounds. Separate regions with borders and signal color.

## Source of truth

| Artifact | Role |
| --- | --- |
| `tokens/hci.tokens.json` | Canonical token values |
| `packages/css/hci-tokens.css` | CSS variables |
| `packages/css/hci-components.css` | Shared `.hci-*` chrome classes |
| `packages/react` | React primitives |
| `packages/svelte` | Svelte 5 / SvelteKit primitives |
| `packages/rails` | Rails engine: helpers, ERB, Stimulus |
| `packages/laravel` | Laravel: Blade components + Livewire |
| `packages/go` | Go HTML partials + HTMX handlers (+ PocketBase) |
| `qt/hci.qss` | Qt Style Sheets |
| `qt/hci.palette.json` | QPalette role map |

## Concrete palette (v0.1)

| Role | Token | Value |
| --- | --- | --- |
| Background / Surface | `color.background.*`, `color.surface.*` | `#000000` |
| Border | `color.border.default` | `#3D4650` |
| Foreground | `color.foreground.primary` | `#E6E9ED` |
| Accent | `color.accent.default` | `#FFB000` |
| Status | `color.status.*` | success / warning / error / info |
| Data | `color.data.1`…`6` | graph / scope colors |

## Stack sketches

### React
```ts
import "@hci/css";
import { Button, Panel, Label } from "@hci/react";
```

### SvelteKit
```svelte
<script lang="ts">
  import "@hci/css";
  import { Button, Panel, Label } from "@hci/svelte";
</script>
```

### Rails + Hotwire
```ruby
gem "hci-design-system", path: "../design-system/packages/rails"
```
```erb
<%= hci_button "Capture", variant: :accent %>
```

### Laravel + Livewire
```bash
composer require hci/design-system:*
php artisan vendor:publish --tag=hci-assets
```
```blade
<x-hci-button variant="accent">Capture</x-hci-button>
<livewire:hci.demo-strip />
```

### Go + HTMX / PocketBase
```go
hci.MountStatic(mux, "/hci/static/")
hci.MountDemoStrip(mux, hci.NewDemoStripStore())
```

### Qt
Load `qt/hci.qss` and map `qt/hci.palette.json`.

## Non-goals (for now)

- Full component library
- Light theme
- Rounded or soft aesthetic
- Gray or elevated panel fills
- Gradient backgrounds
- Routine use of Instrument Serif

Update this file when tokens or implementation patterns change.

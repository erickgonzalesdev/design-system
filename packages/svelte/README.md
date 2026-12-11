# HCI Design System — Svelte / SvelteKit

Svelte 5 primitives and generated tokens, backed by shared `@hci/css`.

## Install (SvelteKit)

From a SvelteKit app in a workspace / monorepo:

```bash
npm install @hci/svelte @hci/css
```

Or path dependency:

```json
{
  "dependencies": {
    "@hci/svelte": "file:../design-system/packages/svelte",
    "@hci/css": "file:../design-system/packages/css"
  }
}
```

## Setup

In `src/routes/+layout.svelte` (or root layout):

```svelte
<script lang="ts">
  import "@hci/css";
  // Load Geist / Geist Mono in the host app.
  let { children } = $props();
</script>

{@render children()}
```

## Usage

```svelte
<script lang="ts">
  import { Button, Panel, Label, hciTokens } from "@hci/svelte";
</script>

<Panel>
  <div style="display:flex;justify-content:space-between;padding:var(--hci-spacing-4)">
    <Label>Inspector</Label>
    <Label tone="accent">Armed</Label>
  </div>
  <Button variant="accent" size="sm">Capture</Button>
</Panel>

<p class="hci-mono">{hciTokens.color.accent.default}</p>
```

Components use the shared `.hci-*` classes from `@hci/css` (pure black, radius 0).

## Build this package

From the monorepo root:

```bash
npm run tokens
npm run --workspace @hci/svelte build
```

## Rules

- Backgrounds `#000000` only — no gray fills / gradient backgrounds
- Geist first; Instrument Serif almost never
- Visible selected / armed / focus states only

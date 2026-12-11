# HCI Design System

Brutalist / Swiss instrument language for dense HCI surfaces — implemented **like [shadcn’s design systems](https://www.shadcn.io/design/vercel)**: a machine-readable **`DESIGN.md`**, shadcn CSS variables, Tailwind-styled components, and an installable **registry**.

Aesthetics stay HCI: pure black, radius `0`, Geist / Geist Mono, amber signal. No gray fills. No decorative gradients.

## Quick start

```bash
npm install
npm run registry   # build public/r/*.json
npm run demo       # http://localhost:5173
```

## How it’s structured

| Path | Purpose |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | AI + human source of truth (Google Labs DESIGN.md format) |
| `tokens/hci.tokens.json` | Token values for generators / multi-stack sync |
| `registry/hci/` | Theme CSS, `cn` util, UI atoms, blocks |
| `registry.json` | shadcn registry catalog |
| `public/r/` | Built registry items (`theme.json`, `button.json`, …) |
| `demo/` | Vite gallery on Tailwind v4 + registry components |
| `packages/*` | Optional multi-stack consumers (Rails, Laravel, Go, Rust, …) |
| `CONTEXT.md` | Short rules for implementers |

## Use with shadcn

1. Drop [`DESIGN.md`](DESIGN.md) into agent context (Cursor, Claude, …).
2. Add the registry namespace (after hosting `public/r`):

```json
{
  "registries": {
    "@hci": "https://your-host/r/{name}.json"
  }
}
```

3. Install:

```bash
npx shadcn@latest add @hci/theme
npx shadcn@latest add @hci/button @hci/card @hci/demo-strip
```

Locally, after `npm run demo`, items are also at `http://localhost:5173/r/<name>.json` once you serve `public/` (or open the built files directly).

## Token → shadcn map

| HCI | shadcn CSS var |
| --- | --- |
| Canvas `#000` | `--background`, `--card` |
| Ink `#E6E9ED` | `--foreground` |
| Signal `#FFB000` | `--primary`, `--ring`, `--accent` |
| Border `#3D4650` | `--border`, `--input` |
| Error `#FF1744` | `--destructive` |
| Radius `0` | `--radius` |

## Principles

- **HCI-first** density and direct manipulation
- **Sharp geometry** — never round
- **One language** — DESIGN.md tokens → shadcn theme → components → blocks

## Status

v0.2 — shadcn-style registry is the primary React path. Multi-stack packages remain available as token consumers.

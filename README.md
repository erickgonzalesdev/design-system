# HCI Design System

Brutalist / Swiss instrument language for dense HCI surfaces — implemented **like [shadcn’s design systems](https://www.shadcn.io/design/vercel)**: a machine-readable **`DESIGN.md`**, shadcn CSS variables, Tailwind-styled components, and an installable **registry**.

Practices take cues from [cosscom/ui](https://github.com/cosscom/ui) (registry + particles + AGENTS) and enforce rules with [@shadcn/lint](https://github.com/shadcn-ui/lint).

Aesthetics stay HCI: pure black, radius `0`, Geist / Geist Mono, amber signal. No gray fills. No decorative gradients.

<p align="center">
  <img src="media/demo-gallery.png" alt="HCI demo gallery — tokens, chrome, and demo strip on a pure black canvas" width="100%" />
</p>

## Quick start

```bash
npm install
npm run registry   # build public/r/*.json
npm run lint       # @shadcn/lint via oxlint
npm run demo       # http://localhost:5173
npm run template   # Next.js admin → http://localhost:3000
```

## How it’s structured

| Path | Purpose |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | AI + human source of truth (Google Labs DESIGN.md format) |
| [`AGENTS.md`](AGENTS.md) | Agent guidelines (lint, registry, aesthetics) |
| `tokens/hci.tokens.json` | Token values for generators / multi-stack sync |
| `registry/default/` | Theme CSS, UI atoms, blocks, particles |
| `registry.json` | shadcn registry catalog |
| `public/r/` | Built registry items (`theme.json`, `button.json`, …) |
| [`templates/hci-admin`](templates/hci-admin) | Next.js + Supabase + Vercel admin template |
| `demo/` | Vite gallery on Tailwind v4 + registry components |
| `media/` | README screenshots |
| `packages/*` | Optional multi-stack consumers (Rails, Laravel, Go, Rust, …) |
| `CONTEXT.md` | Short rules for implementers |

## Admin template

[`templates/hci-admin`](templates/hci-admin) is inspired by [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard): colocated App Router features, auth screens, sidebar shell — wired to HCI theme + Supabase (sample mode when env unset) + Vercel.

| Login | Dashboard | Sessions |
| --- | --- | --- |
| <img src="media/admin-login.png" alt="HCI Admin sample-mode sign-in" /> | <img src="media/admin-dashboard.png" alt="HCI Admin workstation overview" /> | <img src="media/admin-sessions.png" alt="HCI Admin sessions table" /> |

```bash
npm run template
# or: cd templates/hci-admin && npx vercel
```

## Use with shadcn

1. Drop [`DESIGN.md`](DESIGN.md) into agent context.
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

## Lint

```bash
npm run lint
```

Configured in [`.oxlintrc.json`](.oxlintrc.json): `no-raw-colors`, `no-arbitrary-values`, `no-inline-styles`, `no-restyle` with HCI contracts. Registry authoring folders are exempt from `no-restyle`.

## Token → shadcn map

| HCI | shadcn CSS var |
| --- | --- |
| Canvas `#000` | `--background`, `--card` |
| Ink `#E6E9ED` | `--foreground` |
| Signal `#FFB000` | `--primary`, `--ring`, `--accent` |
| Border `#3D4650` | `--border`, `--input` |
| Error `#FF1744` | `--destructive` |
| Radius `0` | `--radius` |

## Status

v0.3 — shadcn registry + lint + Next/Supabase/Vercel admin template. Multi-stack packages remain as token consumers.

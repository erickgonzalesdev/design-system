# HCI Design System

Brutalist / Swiss instrument language for dense HCI surfaces — implemented **like [shadcn’s design systems](https://www.shadcn.io/design/vercel)**: a machine-readable **`DESIGN.md`**, shadcn CSS variables, Tailwind-styled components, and an installable **registry**.

Practices take cues from [cosscom/ui](https://github.com/cosscom/ui) (registry + particles + AGENTS) and enforce rules with [@shadcn/lint](https://github.com/shadcn-ui/lint).

Aesthetics stay HCI: pure black, radius `0`, Geist / Geist Mono, amber signal. No gray fills. No decorative gradients.

<p align="center">
  <img src="media/demo-gallery.png" alt="HCI demo gallery — tokens, chrome, and demo strip on a pure black canvas" width="100%" />
</p>

<p align="center">
  <img src="media/demo-viz.png" alt="HCI visualization panel — sparklines, meters, charts, timeline, heat strip" width="100%" />
</p>

<p align="center">
  <img src="media/pages-live.png" alt="HCI Astro live demo for Cloudflare Pages — install snippet + gallery" width="100%" />
</p>

## Quick start

```bash
npm install
npm run registry   # build public/r/*.json
npm run lint       # @shadcn/lint via oxlint
npm run demo       # Vite gallery → http://localhost:5173
npm run pages      # Astro live demo → http://localhost:4321 (Cloudflare Pages)
npm run template   # Next.js web app → http://localhost:3000
```

## How it’s structured

| Path | Purpose |
| --- | --- |
| [`DESIGN.md`](DESIGN.md) | AI + human source of truth (Google Labs DESIGN.md format) |
| [`AGENTS.md`](AGENTS.md) | Agent guidelines (lint, registry, aesthetics) |
| `tokens/hci.tokens.json` | Token values for generators / multi-stack sync |
| `registry/default/` | Theme CSS, UI atoms (incl. charts/viz), blocks, particles |
| `registry.json` | shadcn registry catalog |
| `public/r/` | Built registry items (`theme.json`, `button.json`, …) |
| [`templates/hci-web`](templates/hci-web) | Next.js + Supabase + Vercel **web app** template |
| [`sites/hci-pages`](sites/hci-pages) | **Astro** live gallery for **Cloudflare Pages** (+ hosted `/r` registry) |
| `demo/` | Vite gallery on Tailwind v4 + registry components |
| `media/` | README screenshots |
| `packages/*` | Optional multi-stack consumers (Rails, Laravel, Go, Rust, …) |
| `CONTEXT.md` | Short rules for implementers |

## Web app template

[`templates/hci-web`](templates/hci-web) is a general-purpose starter (not admin-only): public marketing site, auth, signed-in workspace, plus an optional instrument console. Layout ideas draw from [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard); aesthetics stay HCI.

| Landing | Sign in | Workspace |
| --- | --- | --- |
| <img src="media/web-landing.png" alt="HCI Web marketing landing" /> | <img src="media/web-login.png" alt="HCI Web sample-mode sign-in" /> | <img src="media/web-workspace.png" alt="HCI Web signed-in workspace" /> |

```bash
npm run template
# or: cd templates/hci-web && npx vercel
```

## Live demo (Cloudflare Pages)

[`sites/hci-pages`](sites/hci-pages) is a static Astro site: gallery + installable registry.

```bash
npm run pages:build
# Cloudflare dashboard: build `npm run pages:build`, output `sites/hci-pages/dist`
# or: npm run pages:deploy   # requires wrangler login
```

Set `PUBLIC_SITE_URL` to your Pages hostname so the install snippet shows the correct registry URL.

## Use with shadcn

1. Drop [`DESIGN.md`](DESIGN.md) into agent context.
2. Add the registry namespace (after deploying Pages or otherwise hosting `public/r`):

```json
{
  "registries": {
    "@hci": "https://your-pages-host/r/{name}.json"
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

v0.3 — shadcn registry + lint + Next/Supabase/Vercel web template. Multi-stack packages remain as token consumers.

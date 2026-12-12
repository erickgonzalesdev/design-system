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

## Quick start

```bash
npm install
npm run registry   # build public/r/*.json
npm run lint       # @shadcn/lint via oxlint
npm run demo       # Vite gallery → http://localhost:5173
npm run template   # Next.js live demo → http://localhost:3000
npm run pages      # Cloudflare preview (OpenNext) of the same Next app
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
| [`templates/hci-web`](templates/hci-web) | **Next.js** live demo + web app template (site, `/gallery`, auth, workspace, console) for **Cloudflare** |
| `demo/` | Vite gallery on Tailwind v4 + registry components |
| `media/` | README screenshots |
| `packages/*` | Optional multi-stack consumers (Rails, Laravel, Go, Rust, …) |
| `CONTEXT.md` | Short rules for implementers |

## Live demo (Next.js on Cloudflare)

[`templates/hci-web`](templates/hci-web) **is** the design system demo — not a separate framework. Browse `/gallery` for tokens, chrome, viz, and deep-links into app surfaces; deploy the same app to Cloudflare via OpenNext.

| Landing | Gallery | Workspace |
| --- | --- | --- |
| <img src="media/web-landing.png" alt="HCI Web marketing landing" /> | <img src="media/web-gallery.png" alt="HCI live design gallery" /> | <img src="media/web-workspace.png" alt="HCI Web signed-in workspace" /> |

```bash
npm run template                 # next dev → http://localhost:3000/gallery
npm run pages:build              # OpenNext Cloudflare build
npm run pages:deploy             # wrangler deploy (requires login)
```

Cloudflare hosts the **Next.js** app via OpenNext (Workers — Cloudflare’s supported Next 15 path). The live site serves:

- `/gallery` — full visual demo of DS changes
- `/`, `/workspace`, `/console`, auth — product surfaces
- `/r/*.json` — installable shadcn registry

### Cloudflare Git settings (monorepo)

See **[`CLOUDFLARE.md`](CLOUDFLARE.md)**. Short version:

| Setting | Value |
| --- | --- |
| Root directory | `templates/hci-web` |
| Build command | `node ../../scripts/build-registry.mjs && node scripts/sync-registry.mjs && npx opennextjs-cloudflare build` |
| Deploy command | `npx wrangler deploy` |

If Root directory is the repo root, use build `npm ci && npm run pages:build` and deploy `npx wrangler deploy` (root [`wrangler.jsonc`](wrangler.jsonc) points at the OpenNext output). Bare `npx wrangler deploy` at the workspace root **without** that config fails with a workspace detection error.

Optional GitHub Action: [`.github/workflows/cloudflare-pages.yml`](.github/workflows/cloudflare-pages.yml) (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`).

Also Vercel-compatible (`vercel.json`) if you prefer that host for the same template.

## Use with shadcn

1. Drop [`DESIGN.md`](DESIGN.md) into agent context.
2. Add the registry namespace (after deploying the live demo or otherwise hosting `public/r`):

```json
{
  "registries": {
    "@hci": "https://your-cloudflare-host/r/{name}.json"
  }
}
```

3. Install:

```bash
npx shadcn@latest add @hci/theme
npx shadcn@latest add @hci/button @hci/card @hci/viz-panel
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

v0.3 — shadcn registry + lint + Next.js live demo on Cloudflare (OpenNext) + viz atoms. Multi-stack packages remain as token consumers.

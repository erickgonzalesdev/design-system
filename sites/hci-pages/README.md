# HCI live demo (Astro → Cloudflare Pages)

Static Astro site that hosts the HCI gallery and the installable shadcn registry (`/r/*.json`).

## Local

```bash
# from repo root
npm install
npm run pages          # http://localhost:4321
npm run pages:build    # → sites/hci-pages/dist
```

## Cloudflare Pages

### Dashboard (recommended)

1. Create a Pages project from this GitHub repo.
2. Settings:
   - **Root directory:** `/` (monorepo root)
   - **Build command:** `npm run pages:build`
   - **Build output directory:** `sites/hci-pages/dist`
   - **Node version:** `20` (or set `NODE_VERSION=20` env)
3. Deploy. The gallery is `/`; registry lives at `/r/registry.json`, `/r/theme.json`, …

### CLI

```bash
npx wrangler login
npm run pages:deploy   # builds + wrangler pages deploy
```

`wrangler.toml` sets `pages_build_output_dir = "dist"` relative to this package.

## Registry consumers

After deploy, set:

```json
{
  "registries": {
    "@hci": "https://<your-pages-host>/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @hci/theme
npx shadcn@latest add @hci/button @hci/viz-panel
```

CORS for `/r/*` is opened via `public/_headers`.

## Stack

- Astro (`output: "static"`)
- React islands for interactive registry demos
- Tailwind v4 + HCI `globals.css`
- Wrangler for Pages deploys

# Deploy HCI live demo to Cloudflare

The live demo **is** [`templates/hci-web`](templates/hci-web) (Next.js + OpenNext).  
Do **not** run bare `npx wrangler deploy` from the monorepo root without a config — Wrangler will fail with a workspace detection error.

## Cloudflare dashboard (Git connected)

Use a **Worker** connected to this repo (OpenNext targets Workers; this replaces the old Pages + next-on-pages path for Next 15).

`npm run build` at the monorepo root now ends with **OpenNext** (`opennextjs-cloudflare build`), so `.open-next/worker.js` exists before `npx wrangler deploy`. A plain `next build` alone is not enough for Wrangler.

### Recommended: Root directory = repo root

| Setting | Value |
| --- | --- |
| **Root directory** | `/` (repository root — leave empty) |
| **Build command** | `npm run build` |
| **Deploy command** | `npx wrangler deploy` |
| **Production branch** | `main` (or the Cloudflare Next demo PR branch until merged) |
| **Node version** | `20` preferred (`NODE_VERSION=20`) |

Root [`wrangler.jsonc`](wrangler.jsonc) points at `templates/hci-web/.open-next/*`.

### Alternate: Root directory = app

| Setting | Value |
| --- | --- |
| **Root directory** | `templates/hci-web` |
| **Build command** | `node ../../scripts/build-registry.mjs && node scripts/sync-registry.mjs && npx opennextjs-cloudflare build` |
| **Deploy command** | `npx wrangler deploy` |

Cloudflare installs dependencies from `templates/hci-web/package.json` (includes `wrangler` + `@opennextjs/cloudflare`).

## Local

```bash
npm run pages:build    # registry + OpenNext bundle
npm run pages:deploy   # opennextjs-cloudflare deploy (wrangler login required)
```

## Checklist when a Git deploy fails

1. **`worker.js` was not found** — Build never ran OpenNext. Use `npm run build` (or `npm run pages:build`) from this repo; do not deploy after a plain `next build` only.
2. **Workspace error** — Root directory must be `templates/hci-web`, *or* Root = `/` with the root `wrangler.jsonc`.
3. **Missing `/gallery`** — Deploy the branch that includes the gallery (Cloudflare Next demo PR), not an older `main`.
4. **Secrets** — Optional: `NEXT_PUBLIC_SITE_URL=https://<your-worker>.workers.dev` for install snippets.

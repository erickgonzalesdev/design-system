# Deploy HCI live demo to Cloudflare

The live demo **is** [`templates/hci-web`](templates/hci-web) (Next.js + OpenNext).  
Do **not** run bare `npx wrangler deploy` from the monorepo root without a config — Wrangler will fail with a workspace detection error.

## Cloudflare dashboard (Git connected)

Use a **Worker** connected to this repo (OpenNext targets Workers; this replaces the old Pages + next-on-pages path for Next 15).

### Recommended: Root directory = app

| Setting | Value |
| --- | --- |
| **Root directory** | `templates/hci-web` |
| **Build command** | `node ../../scripts/build-registry.mjs && node scripts/sync-registry.mjs && npx opennextjs-cloudflare build` |
| **Deploy command** | `npx wrangler deploy` |
| **Production branch** | `main` (or this PR branch until merged) |
| **Node version** | `20` (env `NODE_VERSION=20` if needed) |

Cloudflare installs dependencies from `templates/hci-web/package.json` (includes `wrangler` + `@opennextjs/cloudflare`).

### Alternate: Root directory = repo root

| Setting | Value |
| --- | --- |
| **Root directory** | `/` (empty / repository root) |
| **Build command** | `npm ci && npm run pages:build` |
| **Deploy command** | `npx wrangler deploy` |

A root [`wrangler.jsonc`](wrangler.jsonc) points `main` / `assets` at `templates/hci-web/.open-next/*` so deploy works from the workspace root.

## Local

```bash
npm run pages:build    # registry + OpenNext bundle
npm run pages:deploy   # opennextjs-cloudflare deploy (wrangler login required)
```

## Checklist when a Git deploy fails

1. **Workspace error** — Root directory must be `templates/hci-web`, *or* use the root `wrangler.jsonc` with Root = `/`.
2. **Missing `/gallery`** — Deploy the branch that includes the gallery (PR with Cloudflare Next demo), not an older `main`.
3. **No `.open-next`** — Build command must run `opennextjs-cloudflare build`, not only `next build`.
4. **Secrets** — Optional: `NEXT_PUBLIC_SITE_URL=https://<your-worker>.workers.dev` for install snippets.

# Deploy HCI live demo to Cloudflare

The live demo **is** [`templates/cockpit-web`](templates/cockpit-web) (Next.js + OpenNext).  
It hosts all three systems: Cockpit `/`, Utopia `/utopia`, Normie `/normie` (scoped theme embeds + System switcher).  
Do **not** run bare `npx wrangler deploy` from the monorepo root without a config — Wrangler will fail with a workspace detection error.

## Cloudflare dashboard (Git connected)

Use a **Worker** connected to this repo (OpenNext targets Workers; this replaces the old Pages + next-on-pages path for Next 15).

`npm run build` at the monorepo root now ends with **OpenNext** (`opennextjs-cloudflare build`), so `.open-next/worker.js` exists before Wrangler. A plain `next build` alone is not enough.

### Recommended: Root directory = repo root

| Setting | Production | PR preview |
| --- | --- | --- |
| **Root directory** | `/` | `/` |
| **Build command** | `npm run build` | `npm run build` |
| **Deploy command** | `npx wrangler deploy` | `npx wrangler preview` |
| **Branch** | `main` | feature / PR branches |

Root [`wrangler.jsonc`](wrangler.jsonc) points at `templates/cockpit-web/.open-next/*` and includes `"previews": {}` so `wrangler preview` works.

### Alternate: Root directory = app

| Setting | Value |
| --- | --- |
| **Root directory** | `templates/cockpit-web` |
| **Build command** | `node ../../scripts/build-registry.mjs && node scripts/sync-registry.mjs && npx opennextjs-cloudflare build` |
| **Deploy command** | `npx wrangler deploy` |

Cloudflare installs dependencies from `templates/cockpit-web/package.json` (includes `wrangler` + `@opennextjs/cloudflare`).

## Local

```bash
npm run pages:build    # registry + OpenNext bundle
npm run pages:deploy   # opennextjs-cloudflare deploy (wrangler login required)
```

## Checklist when a Git deploy fails

1. **`worker.js` was not found** — Build never ran OpenNext. Use `npm run build` (or `npm run pages:build`); do not deploy after a plain `next build` only.
2. **`previews` block required** — PR builds use `npx wrangler preview`. Root + template `wrangler.jsonc` must include `"previews": {}`.
3. **Workspace error** — Root directory must be `templates/cockpit-web`, *or* Root = `/` with the root `wrangler.jsonc`.
4. **Secrets** — Optional: `NEXT_PUBLIC_SITE_URL=https://<your-worker>.workers.dev` for install snippets.

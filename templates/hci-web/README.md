# HCI Web Template (live demo)

Next.js + Supabase starter that **is** the HCI design-system demo — public site, `/gallery` visual lab, auth, signed-in product surfaces, optional instrument console — deployable to **Cloudflare** (OpenNext) or Vercel.

Inspired by [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) (colocation, auth, shells) and [cosscom/ui](https://github.com/cosscom/ui) registry practices, with aesthetics from [`DESIGN.md`](../../DESIGN.md).

<p align="center">
  <img src="../../media/web-landing.png" alt="HCI Web marketing landing" width="100%" />
</p>

| Gallery | Sign in | Workspace |
| --- | --- | --- |
| <img src="../../media/web-gallery.png" alt="HCI live design gallery" /> | <img src="../../media/web-login.png" alt="HCI Web sample-mode sign-in" /> | <img src="../../media/web-workspace.png" alt="HCI Web signed-in workspace" /> |

## Surfaces

| Route group | Paths | Purpose |
| --- | --- | --- |
| `(site)` | `/`, `/gallery` | Marketing landing + **full visual DS demo** |
| `(auth)` | `/login`, `/signup` | Supabase (or sample) auth |
| `(app)` | `/workspace`, `/sessions`, `/settings`, `/console` | Signed-in web app + optional ops console |

`/gallery` is the live representation of the design system (tokens, chrome, viz, deep-links). Use it to verify UI changes after deploy.

## Stack

- **Next.js** App Router
- **Supabase** Auth (`@supabase/ssr`) — sample cookie mode when env is unset
- **Cloudflare** via `@opennextjs/cloudflare` (+ optional Vercel)
- **shadcn-style** HCI components (`src/components/ui`) including viz atoms
- **Tailwind CSS v4** + HCI CSS variables (`--chart-1` … `--chart-5`)
- **@shadcn/lint** via repo root `oxlint`
- Hosted registry at `/r/*.json` after `sync:registry`

## Quick start

```bash
# from repo root
npm install
npm run --workspace @hci/template-web dev
```

Open [http://localhost:3000/gallery](http://localhost:3000/gallery).

### Cloudflare (live demo)

```bash
# from repo root
npm run pages:build     # OpenNext build → templates/hci-web/.open-next
npm run pages:deploy    # wrangler deploy (requires `npx wrangler login`)
```

Or from this package:

```bash
npm run sync:registry
npm run build:cf
npx wrangler deploy
```

#### Git-connected Worker (dashboard)

Because this repo is an npm **workspace**, Wrangler must run against this app — not the monorepo root:

| Setting | Value |
| --- | --- |
| **Root directory** | `templates/hci-web` |
| **Build command** | `node ../../scripts/build-registry.mjs && node scripts/sync-registry.mjs && npx opennextjs-cloudflare build` |
| **Deploy command** | `npx wrangler deploy` |

Full notes: [`CLOUDFLARE.md`](../../CLOUDFLARE.md).

`wrangler.jsonc` names the Worker `hci-design-system`. Set `NEXT_PUBLIC_SITE_URL` to the public hostname so install snippets resolve correctly.

### Supabase

Copy `.env.example` → `.env.local` and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Auth callback: `/auth/callback` → `/workspace`.

### Vercel (optional)

```bash
cd templates/hci-web
npx vercel
```

## Structure (colocation)

```
src/app/(site)/                 # public web + /gallery
src/app/(auth)/login/_components/
src/app/(app)/workspace/        # default signed-in home
src/app/(app)/console/          # optional dense ops UI
src/components/ui/              # HCI shadcn atoms (+ charts)
src/lib/supabase/
public/r/                       # synced registry (build-time)
```

## Design rules

- Pure black canvas, `--radius: 0`
- Amber `#FFB000` signal / primary
- Geist + Geist Mono
- No gray fills, no decorative gradients
- Chart marks are squares (never circles)

See root [`AGENTS.md`](../../AGENTS.md) and run `npm run lint` after UI edits.

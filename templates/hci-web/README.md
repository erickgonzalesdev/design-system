# HCI Web Template

Next.js + Supabase + Vercel starter for **general web apps** on the HCI shadcn design system — public site, auth, signed-in product surfaces, and an optional instrument console.

Inspired by [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) (colocation, auth, shells) and [cosscom/ui](https://github.com/cosscom/ui) registry practices, with aesthetics from [`DESIGN.md`](../../DESIGN.md).

<p align="center">
  <img src="../../media/web-landing.png" alt="HCI Web marketing landing" width="100%" />
</p>

| Sign in | Workspace app | Console |
| --- | --- | --- |
| <img src="../../media/web-login.png" alt="HCI Web sample-mode sign-in" /> | <img src="../../media/web-workspace.png" alt="HCI Web signed-in workspace" /> | <img src="../../media/web-console.png" alt="HCI instrument console" /> |

## Surfaces

| Route group | Paths | Purpose |
| --- | --- | --- |
| `(site)` | `/` | Public marketing / product landing |
| `(auth)` | `/login`, `/signup` | Supabase (or sample) auth |
| `(app)` | `/workspace`, `/sessions`, `/settings`, `/console` | Signed-in web app + optional ops console |

The template is **not** admin-only. Start from the landing page and workspace; use `/console` only when you need dense instrument UI.

## Stack

- **Next.js** App Router
- **Supabase** Auth (`@supabase/ssr`) — sample cookie mode when env is unset
- **Vercel** (`vercel.json`)
- **shadcn-style** HCI components (`src/components/ui`) including viz atoms (sparkline, meter, charts, timeline, heat-strip)
- **Tailwind CSS v4** + HCI CSS variables (`--chart-1` … `--chart-5`)
- **@shadcn/lint** via repo root `oxlint`

## Quick start

```bash
# from repo root
npm install
npm run --workspace @hci/template-web dev
```

Open [http://localhost:3000](http://localhost:3000). Browse the landing page, then **Sign in → Enter sample session**.

### Supabase

Copy `.env.example` → `.env.local` and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Auth callback: `/auth/callback` → `/workspace`.

### Deploy

```bash
cd templates/hci-web
npx vercel
```

## Structure (colocation)

```
src/app/(site)/                 # public web
src/app/(auth)/login/_components/
src/app/(app)/workspace/        # default signed-in home
src/app/(app)/console/          # optional dense ops UI
src/components/ui/              # HCI shadcn atoms
src/lib/supabase/
```

## Design rules

- Pure black canvas, `--radius: 0`
- Amber `#FFB000` signal / primary
- Geist + Geist Mono
- No gray fills, no decorative gradients

See root [`AGENTS.md`](../../AGENTS.md) and run `npm run lint` after UI edits.

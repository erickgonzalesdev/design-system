# HCI Admin Template

Next.js + Supabase + Vercel admin starter for the **HCI** shadcn design system.

Inspired by [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) (colocated routes, auth screens, dashboard shell) and registry practices from [cosscom/ui](https://github.com/cosscom/ui), with HCI aesthetics from [`DESIGN.md`](../../DESIGN.md).

<p align="center">
  <img src="../../media/admin-dashboard.png" alt="HCI Admin workstation dashboard" width="100%" />
</p>

| Login | Sessions |
| --- | --- |
| <img src="../../media/admin-login.png" alt="HCI Admin sample-mode sign-in" /> | <img src="../../media/admin-sessions.png" alt="HCI Admin sessions table" /> |

## Stack

- **Next.js** App Router
- **Supabase** Auth (`@supabase/ssr`) — sample cookie mode when env is unset
- **Vercel** (`vercel.json`)
- **shadcn-style** HCI components (`src/components/ui`)
- **Tailwind CSS v4** + HCI CSS variables
- **@shadcn/lint** via repo root `oxlint`

## Quick start

```bash
# from repo root
npm install
npm run --workspace @hci/template-admin dev
```

Open [http://localhost:3000](http://localhost:3000). With no Supabase env, use **Enter sample session**.

### Supabase

Copy `.env.example` → `.env.local` and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

Enable Email auth in the Supabase project. Auth callback: `/auth/callback`.

### Deploy

```bash
cd templates/hci-admin
npx vercel
```

Set the same env vars in the Vercel project.

## Structure (colocation)

```
src/app/(auth)/login/_components/   # feature-local UI
src/app/(dashboard)/dashboard/      # overview
src/app/(dashboard)/sessions/
src/app/(dashboard)/settings/
src/components/ui/                  # HCI shadcn atoms
src/lib/supabase/                  # browser + server + middleware clients
```

Pull more HCI items from the monorepo registry:

```bash
npx shadcn@latest add @hci/demo-strip
```

(after pointing `components.json` `registries.@hci` at a hosted `/r/{name}.json`).

## Design rules

- Pure black canvas, `--radius: 0`
- Amber `#FFB000` signal / primary
- Geist + Geist Mono
- No gray fills, no decorative gradients

See root [`AGENTS.md`](../../AGENTS.md) and run `npm run lint` after UI edits.

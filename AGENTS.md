# AGENTS.md

Guidelines for AI agents working in this repository.

## Source of truth

1. Read [`DESIGN.md`](DESIGN.md) before changing UI.
2. Prefer the **shadcn registry** path: `registry/default/ui`, `registry/default/blocks`, `registry/default/particles`.
3. Keep HCI aesthetics: pure black `#000`, `--radius: 0`, Geist / Geist Mono, amber `#FFB000` as `--primary`. No gray fills. No decorative gradients. No rounded corners.

## Registry practices (inspired by [cosscom/ui](https://github.com/cosscom/ui))

- UI atoms live in `registry/default/ui/{name}.tsx` (including visualization: `chart`, `sparkline`, `meter`, `bar-chart`, `line-chart`, `timeline`, `heat-strip`).
- Composed demos / blocks live in `registry/default/blocks/` (`demo-strip`, `viz-panel`).
- Small pattern examples (**particles**) live in `registry/default/particles/p-{component}-{N}.tsx` and default-export `Particle`.
- Import UI as `@/registry/default/ui/{name}` — never invent a parallel component tree.
- Chart series use `--chart-1` … `--chart-5` / `{colors.data-*}` only — no raw palette strokes.
- Set `data-slot` on root elements.
- Own spacing inside atoms via `size` / `variant`; consumers should use layout (`gap`, `mt-*`, `w-full`) instead of restyling padding.

## Lint

After UI changes, run:

```bash
npm run lint
```

Fix every `@shadcn/lint` error. Rules encode this design system (theme colors only, no arbitrary values outside the registry, limited restyles on atoms).

See [`.oxlintrc.json`](.oxlintrc.json) and [shadcn-ui/lint](https://github.com/shadcn-ui/lint).

## Template

The runnable app template is [`templates/hci-web`](templates/hci-web) — Next.js + Supabase + Vercel + HCI shadcn theme for **general web apps** (public site, auth, workspace) plus an optional instrument console.

## Live demo (Cloudflare Pages)

[`sites/hci-pages`](sites/hci-pages) is the Astro static gallery + hosted registry. Prefer it for public demos (`npm run pages` / `npm run pages:build`). Keep HCI aesthetics; sync registry with `npm run registry` before Pages builds.

## Do / don't

**Do:** edit `DESIGN.md` / tokens, extend registry atoms, add particles, regenerate with `npm run tokens` + `npm run registry`.

**Don't:** add gray panel fills, `rounded-*`, raw Tailwind palette colors (`bg-pink-500`), or a second brand accent.

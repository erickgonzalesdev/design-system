# AGENTS.md

Guidelines for AI agents working in this repository.

## Source of truth

1. Read [`DESIGN.md`](DESIGN.md) before changing UI.
2. Prefer the **shadcn registry** path: `registry/default/ui`, `registry/default/blocks`, `registry/default/particles`.
3. Keep HCI aesthetics: pure black `#000`, `--radius: 0`, Geist / Geist Mono. Minimal and text-centric — prefer type/whitespace over borders, icon rows, boxed tags, and accent swatches. Primary CTA is white `#FFFFFF`. Saturated hues are for data/status, not wayfinding. No gray fills. No decorative gradients. No rounded corners. Chart marks are **squares**, never circles. **Thick filled marks** (bars, meters, heat cells, plot/legend/timeline squares) use **dim fill (~40%) + full-chroma outline** — never solid neon slabs.

## Registry practices (inspired by [cosscom/ui](https://github.com/cosscom/ui))

- UI atoms live in `registry/default/ui/{name}.tsx` (forms, feedback, overlays, and visualization: `chart`, `sparkline`, `meter`, `bar-chart`, `line-chart`, `timeline`, `heat-strip`).
- Interactive atoms that need a11y (checkbox, switch, tabs, dialog, tooltip, …) use **`@base-ui/react`** — same foundation as [coss ui](https://coss.com/ui) — styled for HCI (radius 0, mono labels, no pills).
- Composed demos / blocks live in `registry/default/blocks/` (`demo-strip`, `viz-panel`).
- Small pattern examples (**particles**) live in `registry/default/particles/p-{component}-{N}.tsx` and default-export `Particle`.
- Import UI as `@/registry/default/ui/{name}` — never invent a parallel component tree.
- Chart series use `--chart-1` … `--chart-5` / `{colors.data-*}` only — no raw palette strokes.
- Thick filled geometry uses `chartThickBandProps` (SVG) or `chartThickMarkClass` (HTML); thin polylines stay solid stroke.
- Keep expanding toward the coss ui surface area; prefer Base UI primitives over reinventing focus/keyboard behavior.
- Set `data-slot` on root elements.
- Own spacing inside atoms via `size` / `variant`; consumers should use layout (`gap`, `mt-*`, `w-full`) instead of restyling padding.

## Lint

After UI changes, run:

```bash
npm run lint
```

Fix every `@shadcn/lint` error. Rules encode this design system (theme colors only, no arbitrary values outside the registry, limited restyles on atoms).

See [`.oxlintrc.json`](.oxlintrc.json) and [shadcn-ui/lint](https://github.com/shadcn-ui/lint).

## Template / live demo

[`templates/hci-web`](templates/hci-web) is the **Next.js** representation of the design system (public site, `/gallery` visual demo, auth, workspace, console). Host it on **Cloudflare** via OpenNext (`npm run pages:build` / `pages:deploy`). Keep template `src/components/ui` in sync when registry atoms change.

**Gallery completeness (required):** `/gallery` must demonstrate every registry UI atom and every block. When you add or rename an atom/block under `registry/default/ui` or `registry/default/blocks`, update `templates/hci-web/src/app/(site)/gallery/_components/gallery-inventory.ts` and ship a live demo of it in the gallery in the same change. Do not leave new surface area undocumented on the demo site.

## Do / don't

**Do:** edit `DESIGN.md` / `tokens/hci.tokens.json` / `registry/default/**`, extend registry atoms, add particles, run `npm run registry` (builds `public/r` **and** syncs template UI via `scripts/sync-template-ui.mjs`). Do not hand-edit `templates/hci-web/src/components/ui` — edit the registry and sync.

**Don't:** add gray panel fills, `rounded-*`, raw Tailwind palette colors (`bg-pink-500`), circular chart marks, solid neon thick fills, a second brand accent, or revive removed multi-stack package trees.

# AGENTS.md

Guidelines for AI agents working in this repository.

## What this repo is

Opinionated **UI systems** for web apps: each system = **design (`DESIGN.md`) + shadcn component registry + finished Next.js template**. Not a token dump, not a coss ui derivative. Stack is **shadcn/ui** (registry schema, CSS variables, Tailwind, `@shadcn/lint`).

Read [`SYSTEMS.md`](SYSTEMS.md) first. Structured usage docs are DSDS under [`dsds/`](dsds/README.md); token values for docs are DTCG under [`tokens/`](tokens/README.md). Do not restyle a system while editing those files. Systems: **Cockpit** (primary/complete), **Utopia** (scaffold), **Normie** (scaffold). Match aesthetics to the system you are editing — do not mix Cockpit neon HUD into Utopia/Normie.

## Source of truth (Cockpit)

1. Read [`systems/cockpit/DESIGN.md`](systems/cockpit/DESIGN.md) before changing Cockpit UI.
2. Prefer the **shadcn registry** path: `registry/cockpit/ui`, `registry/cockpit/blocks`, `registry/cockpit/particles`.
3. Cockpit aesthetics: pure black `#000`, `--radius: 0`, **Terminus** for UI type. Minimal and text-centric — prefer type/whitespace over borders, icon rows, boxed tags, and accent swatches. When an icon is necessary, use **Terminus Unicode** (`Icon` / `cockpitGlyphs`) — not Lucide, Phosphor, or SVG pictograms. Primary CTA is white `#FFFFFF`. Saturated hues are for data/status, not wayfinding. No gray fills. No decorative gradients. No rounded corners. Chart marks are **squares**, never circles. **Thick filled marks** (bars, meters, heat cells, plot/legend/timeline squares) use **dim fill (~40%) + full-chroma outline** — never solid neon slabs.

## Registry practices (shadcn)

- UI atoms live in `registry/cockpit/ui/{name}.tsx` (forms, feedback, overlays, and visualization: `chart`, `sparkline`, `meter`, `bar-chart`, `line-chart`, `timeline`, `heat-strip`).
- Interactive atoms that need a11y (checkbox, switch, tabs, dialog, tooltip, …) use accessible primitives (currently `@base-ui/react`) styled for Cockpit — radius 0, mono labels, no pills. Prefer patterns that stay compatible with the shadcn registry model.
- Composed demos / blocks live in `registry/cockpit/blocks/` (`demo-strip`, `viz-panel`).
- Small pattern examples (**particles**) live in `registry/cockpit/particles/p-{component}-{N}.tsx` and default-export `Particle`.
- Import UI as `@/registry/cockpit/ui/{name}` — never invent a parallel component tree.
- Chart series use `--chart-1` … `--chart-5` / data tokens only — no raw palette strokes.
- Thick filled geometry uses `chartThickBandProps` (SVG) or `chartThickMarkClass` (HTML); thin polylines stay solid stroke.
- Expand the registry toward a complete app surface (forms, overlays, data viz, nav) — not toward another library’s catalog for its own sake.
- Set `data-slot` on root elements.
- Own spacing inside atoms via `size` / `variant`; consumers should use layout (`gap`, `mt-*`, `w-full`) instead of restyling padding.

## Utopia & Normie (scaffolds)

- Utopia: `systems/utopia/DESIGN.md`, `registry/utopia/`, `templates/utopia-web` — Tufte paper/serif/margin notes; gray-first charts.
- Normie: `systems/normie/DESIGN.md`, `registry/normie/`, `templates/normie-web` — shadcn preset `buFzo9A` (Lyra, Neutral, Geist, radius 0, Phosphor).
- Grow each registry in place; keep `/gallery` honest as atoms land.

## Lint

After UI changes, run:

```bash
npm run lint
```

Fix every `@shadcn/lint` error. Rules encode this system (theme colors only, no arbitrary values outside the registry, limited restyles on atoms).

See [`.oxlintrc.json`](.oxlintrc.json) and [shadcn-ui/lint](https://github.com/shadcn-ui/lint).

## Template / live demo

[`templates/cockpit-web`](templates/cockpit-web) is the **deployed demo**. Cockpit lives at `/`; Utopia and Normie are **embedded** at `/utopia` and `/normie` with scoped `.hci-*` theme wrappers (do not merge their CSS into Cockpit `:root`). The **System** switcher hard-navigates between them. Host on **Cloudflare** via OpenNext (`npm run pages:build` / `pages:deploy`). Keep Cockpit `src/components/ui` in sync when registry atoms change.

**Gallery completeness (required):** `/gallery` must demonstrate every Cockpit registry UI atom and every block. When you add or rename an atom/block under `registry/cockpit/ui` or `registry/cockpit/blocks`, update `templates/cockpit-web/src/app/(site)/gallery/_components/gallery-inventory.ts` and ship a live demo of it in the gallery in the same change.

## Do / don't

**Do:** edit `systems/cockpit/DESIGN.md` / `systems/cockpit/tokens.json` / `registry/cockpit/**`, extend registry atoms, add particles, run `npm run registry` (builds `public/r` **and** syncs the Cockpit template via `scripts/sync-template-ui.mjs`). Do not hand-edit `templates/cockpit-web/src/components/ui` — edit the registry and sync.

**Don't:** treat this as a coss ui port; add gray panel fills, `rounded-*`, raw Tailwind palette colors (`bg-pink-500`), circular chart marks, solid neon thick fills, a second brand accent, or invent a second unfinished system folder without a DESIGN.md + registry + template.

# AGENTS.md

Guidelines for AI agents working in this repository.

## What this repo is

Three UI systems for web apps. Each system is **DSDS rules + DTCG tokens + shadcn registry + Next.js template**. Not a coss ui derivative.

Read [`SYSTEMS.md`](SYSTEMS.md) first. Systems: **Cockpit**, **Utopia**, **Normie**. Match aesthetics to the system you are editing. Do not mix them.

## Source of truth

| Concern | Path |
| --- | --- |
| Usage rules, guidelines, relationships | `dsds/<system>.dsds.yaml` and `dsds/<system>/` |
| Token values | `tokens/<system>/` (DTCG 2025.10) |
| Component implementation | `registry/<system>/` |
| Finished app | `templates/<system>-web/` (Cockpit is `templates/cockpit-web`) |

1. Read the system's DSDS narrative and component entries before changing UI.
2. Change token values in `tokens/<system>/`, then keep `registry/<system>/globals.css` CSS variables in sync.
3. Prefer the shadcn registry path. Do not invent a parallel component tree.

## Cockpit

Pure black `#000`, `--radius: 0`, Terminus. When an icon is necessary, use Terminus Unicode (`Icon` / `cockpitGlyphs`) — not Lucide, Phosphor, or SVG pictograms. Primary CTA is white `#FFFFFF`. Saturated hues are for data/status, not wayfinding. No gray fills. No decorative gradients. Chart marks are squares. Thick filled marks use dim fill (~40%) + full-chroma outline.

## Registry practices

- UI atoms live in `registry/cockpit/ui/{name}.tsx`.
- Interactive atoms use accessible primitives styled for the system.
- Blocks live in `registry/cockpit/blocks/`. Particles live in `registry/cockpit/particles/`.
- Import UI as `@/registry/cockpit/ui/{name}`.
- Chart series use `--chart-1` … `--chart-5` only.
- Set `data-slot` on root elements.

## Utopia and Normie

- Utopia: `dsds/utopia.dsds.yaml`, `tokens/utopia/`, `registry/utopia/`, `templates/utopia-web` — cream paper, serif, margin notes, gray-first charts.
- Normie: `dsds/normie.dsds.yaml`, `tokens/normie/`, `registry/normie/`, `templates/normie-web` — preset `buFzo9A` (Lyra, Neutral, Geist, radius 0, Phosphor).

## Lint

```bash
npm run lint
npm run docs:validate
```

## Template / live demo

[`templates/cockpit-web`](templates/cockpit-web) is the deployed demo. Cockpit is `/`; Utopia and Normie are embedded at `/utopia` and `/normie`. `/gallery` must demonstrate every Cockpit registry UI atom and every block.

## Do / don't

**Do:** edit `dsds/`, `tokens/`, and `registry/`; run `npm run registry` after registry changes; run `npm run docs:build` after doc changes.

**Don't:** add gray fills, rounded corners, raw Tailwind palette colors, circular chart marks, or solid neon thick fills to Cockpit; mix system aesthetics; treat the old `systems/*/DESIGN.md` or `tokens.json` files as current — those paths are retired.

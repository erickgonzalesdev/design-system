# HCI UI Systems — implementer context

Read the system's DSDS documents first. Cockpit: [`dsds/cockpit.dsds.yaml`](dsds/cockpit.dsds.yaml). Token values: [`tokens/cockpit/`](tokens/cockpit/). Overview: [`SYSTEMS.md`](SYSTEMS.md).

## Product intent

Ship ready-to-use UI systems: DSDS rules, DTCG tokens, shadcn components, and a finished template.

## Core rules (Cockpit)

1. No rounded corners. Chart marks are squares. Thick filled marks use dim series fill (~40%) + full-chroma outline.
2. No soft, pastel, or low-saturation colors.
3. UI typeface: Terminus. Do not use Instrument Serif in default UI.
4. Prefer visible state, direct manipulation, and high information density.
5. Implement through shadcn/ui CSS variables and registry components.
6. Backgrounds are pure black only. No gray fills. No gradient backgrounds.
7. Edit `dsds/cockpit/`, `tokens/cockpit/`, and `registry/cockpit/globals.css`, then run `npm run registry` and `npm run docs:validate`.

## Source of truth

| Artifact | Role |
| --- | --- |
| `dsds/` | DSDS usage rules, narratives, component docs |
| `tokens/` | DTCG 2025.10 token values |
| `registry/cockpit/` | shadcn theme, UI atoms, blocks, particles |
| `registry.json` / `public/r` | Installable registry catalog |
| `templates/cockpit-web` | Finished Next.js Cockpit app + `/gallery` |
| `AGENTS.md` / `.oxlintrc.json` | Agent rules + `@shadcn/lint` |

## Non-goals

- Soft / rounded marketing aesthetic for Cockpit
- Gray or elevated panel fills
- Gradient backgrounds
- Light theme for Cockpit
- Framing this repo as a coss ui clone

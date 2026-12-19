# HCI UI Systems

This repo is **not** a loose token pack. It ships **opinionated, finished UI systems** for web apps — each one is a design language + shadcn component registry + ready-to-run app template.

## Product shape (every system)

| Layer | What you get |
| --- | --- |
| **Design** | `DESIGN.md` + tokens — rules an agent or human can follow without inventing chrome |
| **Components** | Installable **shadcn** registry (theme, atoms, blocks, particles) |
| **Template** | Next.js app that already uses the system (gallery, product shells) |

Systems are **built on [shadcn/ui](https://ui.shadcn.com)** (CSS variables, registry schema, Tailwind, `@shadcn/lint`). Interactive a11y primitives may use Base UI or Radix where it fits shadcn patterns — they are **not** a fork of coss ui.

## Systems

| Id | Status | Aesthetic (short) | Design | Registry | Template |
| --- | --- | --- | --- | --- | --- |
| **cockpit** | Active | Dense HUD / instrument — pure black, radius 0, Terminus | [`systems/cockpit/DESIGN.md`](systems/cockpit/DESIGN.md) | [`registry/cockpit`](registry/cockpit) | [`templates/cockpit-web`](templates/cockpit-web) |
| **utopia** | Scaffold | Tufte + scholastic calm — cream paper, serif, margin notes, high data-ink | [`systems/utopia/DESIGN.md`](systems/utopia/DESIGN.md) | [`registry/utopia`](registry/utopia) | [`templates/utopia-web`](templates/utopia-web) |
| **normie** | Scaffold | Default product app — shadcn `buFzo9A` (Lyra, Neutral, Geist, radius 0, Phosphor) | [`systems/normie/DESIGN.md`](systems/normie/DESIGN.md) | [`registry/normie`](registry/normie) | [`templates/normie-web`](templates/normie-web) |

Root [`DESIGN.md`](DESIGN.md) points at the **primary** system (Cockpit) for tooling that expects a root design file.

## Ports (standalone apps)

| System | Dev command | Port |
| --- | --- | --- |
| Cockpit | `npm run template` | 3000 |
| Utopia | `npm run template:utopia` | 3001 |
| Normie | `npm run template:normie` | 3002 |

## Demo site switcher

The **deployed demo** is [`templates/cockpit-web`](templates/cockpit-web). Utopia and Normie are **embedded** there with scoped theme wrappers so aesthetics stay isolated:

| System | Demo path |
| --- | --- |
| Cockpit | `/` · `/gallery` |
| Utopia | `/utopia` · `/utopia/gallery` |
| Normie | `/normie` · `/normie/gallery` |

A **System** switcher in each shell hard-navigates between those paths. Catalog: [`systems/catalog.json`](systems/catalog.json).

Each system gallery is a **live demo** of that system (tokens, controls, forms, sample workspace) — not a token dump. Cockpit remains the deepest; Utopia/Normie galleries grow as their registries expand.

Standalone Utopia/Normie apps keep the same switcher, linking to sibling ports (`:3000` / `:3001` / `:3002`) or `NEXT_PUBLIC_COCKPIT_URL` / `NEXT_PUBLIC_UTOPIA_URL` / `NEXT_PUBLIC_NORMIE_URL`.

## Adding / expanding a system

1. Keep `systems/<id>/DESIGN.md` as the long-form narrative. Keep DTCG values in `tokens/<id>/` and DSDS rules in `dsds/<id>.dsds.yaml`. `tokens.json` remains the legacy shadcn snapshot.
2. Grow `registry/<id>/` (globals, `ui/`, `blocks/`, `particles/`, `lib/`).
3. Keep `templates/<id>-web/` in sync; `/gallery` must demonstrate new atoms.
4. Update this table when status moves from Scaffold → Active.

**Cockpit** remains the most complete system. Utopia and Normie ship as opinionated scaffolds — expand atoms toward full app coverage without copying Cockpit’s neon HUD language into them.

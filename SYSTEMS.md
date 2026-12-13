# HCI UI Systems

This repo is **not** a loose token pack. It ships **opinionated, finished UI systems** for web apps — each one is a design language + shadcn component registry + ready-to-run app template.

## Product shape (every system)

| Layer | What you get |
| --- | --- |
| **Design** | `DESIGN.md` + tokens — rules an agent or human can follow without inventing chrome |
| **Components** | Installable **shadcn** registry (theme, atoms, blocks, particles) |
| **Template** | Next.js app that already uses the system (gallery, auth, product shells) |

Systems are **built on [shadcn/ui](https://ui.shadcn.com)** (CSS variables, registry schema, Tailwind, `@shadcn/lint`). Interactive a11y primitives may use Base UI or Radix where it fits shadcn patterns — they are **not** a fork of [coss ui](https://coss.com/ui) and must not be framed that way.

## Systems

| Id | Status | Aesthetic (short) | Design | Registry | Template |
| --- | --- | --- | --- | --- | --- |
| **cockpit** | Active | Dense HUD / instrument workstation — pure black, radius 0, Terminus | [`systems/cockpit/DESIGN.md`](systems/cockpit/DESIGN.md) | [`registry/cockpit`](registry/cockpit) | [`templates/cockpit-web`](templates/cockpit-web) |
| **TBD** | Planned | _(you’ll define next)_ | `systems/<id>/` | `registry/<id>/` | `templates/<id>-web/` |
| **TBD** | Planned | _(you’ll define next)_ | `systems/<id>/` | `registry/<id>/` | `templates/<id>-web/` |

Root [`DESIGN.md`](DESIGN.md) always points at the **primary** active system (currently Cockpit) so tooling that expects a root design file still works.

## Adding a new system

1. Create `systems/<id>/DESIGN.md` + `tokens.json`.
2. Add `registry/<id>/` (theme globals, `ui/`, `blocks/`, `particles/`, `lib/`).
3. Add `templates/<id>-web/` (or clone Cockpit’s template and restyle).
4. Register the catalog (root or per-system `registry.json`) and wire `npm run registry` / sync / gallery inventory for that id.
5. Document the row in this file.

Until the second and third systems are specified, all production work stays on **Cockpit**.

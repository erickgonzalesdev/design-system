# HCI UI Systems

Each system is DSDS rules, DTCG tokens, a shadcn registry, and a Next.js template.

| Layer | Path |
| --- | --- |
| Rules | `dsds/<id>.dsds.yaml` |
| Tokens | `tokens/<id>/` |
| Components | `registry/<id>/` |
| Template | `templates/<id>-web/` |

## Systems

| Id | Status | Aesthetic | Rules | Registry | Template |
| --- | --- | --- | --- | --- | --- |
| **cockpit** | Active | Pure black HUD, radius 0, Terminus | [`dsds/cockpit.dsds.yaml`](dsds/cockpit.dsds.yaml) | [`registry/cockpit`](registry/cockpit) | [`templates/cockpit-web`](templates/cockpit-web) |
| **utopia** | Scaffold | Cream paper, serif, margin notes | [`dsds/utopia.dsds.yaml`](dsds/utopia.dsds.yaml) | [`registry/utopia`](registry/utopia) | [`templates/utopia-web`](templates/utopia-web) |
| **normie** | Scaffold | shadcn `buFzo9A`, Geist, radius 0 | [`dsds/normie.dsds.yaml`](dsds/normie.dsds.yaml) | [`registry/normie`](registry/normie) | [`templates/normie-web`](templates/normie-web) |

## Demo

The deployed demo is [`templates/cockpit-web`](templates/cockpit-web). Utopia and Normie are embedded at `/utopia` and `/normie`.

| System | Dev command | Port | Demo path |
| --- | --- | --- | --- |
| Cockpit | `npm run template` | 3000 | `/` · `/gallery` |
| Utopia | `npm run template:utopia` | 3001 | `/utopia` · `/utopia/gallery` |
| Normie | `npm run template:normie` | 3002 | `/normie` · `/normie/gallery` |

## Expanding a system

1. Update DTCG values in `tokens/<id>/` and DSDS rules in `dsds/<id>/`.
2. Grow `registry/<id>/` and keep the matching `globals.css` variables in sync.
3. Keep `templates/<id>-web/` in sync. `/gallery` must show new atoms.
4. Run `npm run docs:validate` and `npm run docs:build`.

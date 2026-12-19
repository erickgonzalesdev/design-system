# HCI UI Systems

Structured docs: **DTCG** token values in [`tokens/`](tokens/README.md), **DSDS** rules and relationships in [`dsds/`](dsds/README.md). The reusable site generator is [`packages/dsds-site`](packages/dsds-site/README.md). The live shadcn templates and registries are unchanged.

Opinionated, **ready-to-use UI systems** for web apps — each one is a **design language + [shadcn/ui](https://ui.shadcn.com) component library + finished Next.js template**. Not a loose token kit. Not a [coss ui](https://coss.com/ui) port.

See [`SYSTEMS.md`](SYSTEMS.md) for the multi-system model.

| System | Role |
| --- | --- |
| **Cockpit** | Dense HUD / instrument (most complete) |
| **Utopia** | Tufte + scholastic calm (scaffold) |
| **Normie** | shadcn `buFzo9A` Lyra/Neutral/Geist (scaffold) |

## Cockpit (active)

Dense HUD / instrument UI: pure black, radius `0`, Terminus, white primary CTAs, saturated hues for data/status only. No gray fills. No decorative gradients.

| Layer | Path |
| --- | --- |
| Design | [`systems/cockpit/DESIGN.md`](systems/cockpit/DESIGN.md) |
| Tokens | [`systems/cockpit/tokens.json`](systems/cockpit/tokens.json) |
| Registry | [`registry/cockpit`](registry/cockpit) |
| Template | [`templates/cockpit-web`](templates/cockpit-web) |

<p align="center">
  <img src="media/web-gallery.png" alt="Cockpit live gallery" width="100%" />
</p>

### Quick start (Cockpit)

```bash
npm install
npm run registry   # build public/r/*.json + sync template UI
npm run lint       # @shadcn/lint via oxlint
npm run template   # Next.js → http://localhost:3000
npm run pages      # Cloudflare preview (OpenNext)
```

### Live template

[`templates/cockpit-web`](templates/cockpit-web) **is** the finished Cockpit app: `/gallery`, marketing, auth, workspace, console — plus `/r/*.json` for the installable registry.

```bash
npm run template                 # next dev
npm run pages:build              # OpenNext Cloudflare build
npm run pages:deploy             # wrangler deploy
```

Cloudflare settings: [`CLOUDFLARE.md`](CLOUDFLARE.md). Root directory should be `/` or `templates/cockpit-web` as documented there.

### Use with shadcn

1. Put [`systems/cockpit/DESIGN.md`](systems/cockpit/DESIGN.md) in agent context.
2. Point a registry namespace at the hosted `/r/{name}.json` (after deploy):

```json
{
  "registries": {
    "@cockpit": "https://your-host/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @cockpit/theme
npx shadcn@latest add @cockpit/button @cockpit/tabs @cockpit/viz-panel
```

## Repo map

| Path | Purpose |
| --- | --- |
| [`SYSTEMS.md`](SYSTEMS.md) | Multi-system product map |
| [`DESIGN.md`](DESIGN.md) | Pointer to the primary system design file |
| [`AGENTS.md`](AGENTS.md) | Agent guidelines |
| `systems/cockpit/` | Cockpit design + tokens |
| `registry/cockpit/` | Cockpit shadcn theme, atoms, blocks, particles |
| `registry.json` / `public/r/` | Built installable registry |
| `templates/cockpit-web/` | Finished Cockpit Next.js app |
| `media/` | Screenshots |

## Utopia & Normie (scaffolds)

```bash
npm run template:utopia   # http://localhost:3001
npm run template:normie   # http://localhost:3002
```

- Utopia: [`systems/utopia/DESIGN.md`](systems/utopia/DESIGN.md) · [`templates/utopia-web`](templates/utopia-web)
- Normie: [`systems/normie/DESIGN.md`](systems/normie/DESIGN.md) · [`templates/normie-web`](templates/normie-web)

## Documentation site

```bash
npm install --prefix packages/dsds-site
npm run docs:validate
npm run docs:build
```

Open `packages/dsds-site/dist/index.html`. Point the same generator at another DSDS repo with `--src`.

## Lint

```bash
npm run lint
```

Enforced with [@shadcn/lint](https://github.com/shadcn-ui/lint) via oxlint.

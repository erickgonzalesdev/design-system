# HCI UI Systems

Three finished UI systems for web apps. Each one is a design language, a shadcn registry, and a Next.js template.

| Layer | Where | Format |
| --- | --- | --- |
| Token values | [`tokens/`](tokens/README.md) | DTCG 2025.10 JSON |
| Usage rules, components, relationships | [`dsds/`](dsds/README.md) | DSDS 0.25.1 YAML |
| Components | [`registry/`](registry/) | shadcn registry |
| Apps | [`templates/`](templates/) | Next.js |

DTCG holds the values. DSDS holds how, when, and why. The registries and templates implement those systems. Do not mix Cockpit, Utopia, and Normie aesthetics.

| System | Role | Docs | Tokens |
| --- | --- | --- | --- |
| **Cockpit** | Dense HUD / instrument | [`dsds/cockpit.dsds.yaml`](dsds/cockpit.dsds.yaml) | [`tokens/cockpit/`](tokens/cockpit/) |
| **Utopia** | Tufte / scholastic | [`dsds/utopia.dsds.yaml`](dsds/utopia.dsds.yaml) | [`tokens/utopia/`](tokens/utopia/) |
| **Normie** | shadcn `buFzo9A` | [`dsds/normie.dsds.yaml`](dsds/normie.dsds.yaml) | [`tokens/normie/`](tokens/normie/) |

See [`SYSTEMS.md`](SYSTEMS.md) for the product map.

## Cockpit

Pure black, radius `0`, Terminus, white primary actions. Saturated hues are for data and status only.

| Layer | Path |
| --- | --- |
| Rules | [`dsds/cockpit.dsds.yaml`](dsds/cockpit.dsds.yaml) |
| Tokens | [`tokens/cockpit/semantic.tokens.json`](tokens/cockpit/semantic.tokens.json) |
| Registry | [`registry/cockpit`](registry/cockpit) |
| Template | [`templates/cockpit-web`](templates/cockpit-web) |

<p align="center">
  <img src="media/web-gallery.png" alt="Cockpit live gallery" width="100%" />
</p>

```bash
npm install
npm run registry
npm run lint
npm run template          # http://localhost:3000
npm run template:utopia   # http://localhost:3001
npm run template:normie   # http://localhost:3002
```

The deployed demo is [`templates/cockpit-web`](templates/cockpit-web): Cockpit at `/`, Utopia at `/utopia`, Normie at `/normie`. Cloudflare settings: [`CLOUDFLARE.md`](CLOUDFLARE.md).

## Documentation site

```bash
npm install --prefix packages/dsds-site
npm run docs:validate
npm run docs:build
```

Open `packages/dsds-site/dist/index.html`. The generator reads any repo with `/dsds` and `/tokens`.

To change a value, edit the DTCG file under `tokens/`. To change a rule, edit the DSDS YAML under `dsds/`. Then rebuild the docs site.

## Use with shadcn

```bash
npx shadcn@latest add @cockpit/theme
npx shadcn@latest add @cockpit/button @cockpit/tabs @cockpit/viz-panel
```

## Repo map

| Path | Purpose |
| --- | --- |
| [`tokens/`](tokens/README.md) | DTCG token values |
| [`dsds/`](dsds/README.md) | DSDS documentation |
| [`packages/dsds-site`](packages/dsds-site/README.md) | Docs site generator |
| [`registry/`](registry/) | shadcn components |
| [`templates/`](templates/) | Finished Next.js apps |
| [`SYSTEMS.md`](SYSTEMS.md) | Product map |
| [`AGENTS.md`](AGENTS.md) | Agent guidelines |

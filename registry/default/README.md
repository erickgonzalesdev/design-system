# HCI registry (`default` style)

Layout mirrors [cosscom/ui](https://github.com/cosscom/ui): `ui/` atoms, `blocks/`, `particles/`, plus theme CSS.

```
registry/default/
  globals.css
  lib/utils.ts
  ui/           # button, card, chart, sparkline, meter, …
  blocks/       # demo-strip, viz-panel, …
  particles/    # p-button-1, p-line-chart-1, …
```

```bash
npm run registry   # → public/r/*.json
npm run lint       # @shadcn/lint via oxlint
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) and root [`AGENTS.md`](../../AGENTS.md).

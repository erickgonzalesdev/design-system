# HCI registry (`default` style)

Layout mirrors [cosscom/ui](https://github.com/cosscom/ui): `ui/` atoms, `blocks/`, `particles/`, plus theme CSS. Interactive atoms use `@base-ui/react` (same foundation as coss), styled for HCI.

```
registry/default/
  globals.css
  lib/utils.ts
  ui/           # button, tabs, dialog, table, chart, meter, …
  blocks/       # demo-strip, viz-panel, …
  particles/    # p-button-1, p-tabs-1, p-table-1, …
```

```bash
npm run registry   # → public/r/*.json
npm run lint       # @shadcn/lint via oxlint
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) and root [`AGENTS.md`](../../AGENTS.md).

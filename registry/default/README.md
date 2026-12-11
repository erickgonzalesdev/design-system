# HCI registry (`default` style)

Layout mirrors [cosscom/ui](https://github.com/cosscom/ui): `ui/` atoms, `blocks/`, `particles/`, plus theme CSS.

```
registry/default/
  globals.css
  lib/utils.ts
  ui/           # button, card, input, …
  blocks/       # demo-strip, …
  particles/    # p-button-1, p-card-1, …
```

```bash
npm run registry   # → public/r/*.json
npm run lint       # @shadcn/lint via oxlint
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) and root [`AGENTS.md`](../../AGENTS.md).

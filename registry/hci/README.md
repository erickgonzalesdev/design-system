# HCI shadcn registry

Source components for the installable registry. Aesthetics match [`DESIGN.md`](../../DESIGN.md).

```
registry/hci/
  globals.css     # shadcn CSS variables + Tailwind v4 theme
  lib/utils.ts    # cn()
  ui/             # atoms (button, card, input, …)
  blocks/         # composed blocks (demo-strip, …)
```

```bash
npm run registry   # → public/r/*.json
```

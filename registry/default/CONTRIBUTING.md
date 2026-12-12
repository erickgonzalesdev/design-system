# Contributing to the HCI registry

Patterns follow [cosscom/ui](https://github.com/cosscom/ui) (registry + particles) while keeping HCI aesthetics.

## UI atoms

Location: `registry/default/ui/`

1. One file per component (`button.tsx`, `card.tsx`, …).
2. Use `cn` + `cva`, export named components.
3. Put `data-slot` on the root.
4. Register the item in root [`registry.json`](../../registry.json).
5. Run `npm run registry`.

## Particles

Location: `registry/default/particles/`

Naming: `p-{component}-{N}.tsx` (e.g. `p-button-1.tsx`).

```tsx
import { Button } from "@/registry/default/ui/button";

export default function Particle() {
  return <Button variant="primary">Capture</Button>;
}
```

- Default export must be named `Particle`.
- Import only from `@/registry/default/ui/…`.
- Add `"use client"` only when hooks / browser APIs are required.
- Register in `registry.json` as `type: "registry:block"`.

## Blocks

Location: `registry/default/blocks/` — multi-file or interactive compositions (e.g. `demo-strip`).

## Checklist

```bash
npm run lint
npm run registry   # build public/r + sync templates/hci-web UI
npm run typecheck
```

Edit atoms only under `registry/default/`. `npm run registry` / `npm run sync:ui` rewrites template copies.

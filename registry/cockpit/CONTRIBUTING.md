# Contributing to the Cockpit registry

Follow [`../../systems/cockpit/DESIGN.md`](../../systems/cockpit/DESIGN.md) and [`../../AGENTS.md`](../../AGENTS.md).

1. Add or edit atoms under `ui/`, blocks under `blocks/`, particles under `particles/`.
2. Keep aesthetics: pure black, radius 0, Terminus, white primary CTAs, data hues only for charts/status.
3. Use shadcn patterns (`cn`, `cva`, `data-slot`, CSS variables).
4. Run `npm run registry` then `npm run lint`.
5. Demonstrate every new atom/block on `/gallery` (see gallery inventory).

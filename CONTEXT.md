# Design System Context

Primary context for AI and human implementers. Prefer **`DESIGN.md`** as the machine-readable source of truth (Google Labs DESIGN.md format, same pattern as [shadcn.io/design/vercel](https://www.shadcn.io/design/vercel)).

## Core Rules

1. No rounded corners. All geometry is sharp (`border-radius: 0` / `--radius: 0`). Chart marks are squares, never circles. Thick filled marks use dim series fill (~40%) + full-chroma outline — never solid neon.
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. Sans-serif: **Geist**. Mono: **Geist Mono**. Serif: **Instrument Serif** only when strictly necessary — default UI never uses it.
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. **Implement through shadcn/ui patterns**: CSS variables (`--background`, `--primary`, …), Tailwind utilities, copyable registry components (`cn` + `cva`). Interactive atoms use `@base-ui/react` (coss-aligned); keep expanding the registry toward the coss ui surface.
6. Backgrounds are pure black (`#000000`) only. No gray fills. No gradient backgrounds. Separate regions with borders and signal color.
7. Edit `DESIGN.md` and/or `tokens/hci.tokens.json` + `registry/default/globals.css`, then run `npm run registry`.

## Source of truth

| Artifact | Role |
| --- | --- |
| `DESIGN.md` | AI-readable system (prose + YAML tokens) |
| `tokens/hci.tokens.json` | Canonical token values (reference for theme sync) |
| `registry/default/` | shadcn-style theme, UI atoms, blocks, particles |
| `registry.json` / `public/r` | Installable registry catalog |
| `templates/hci-web` | Next.js live demo + web app (site, `/gallery`, app, console) for Cloudflare |
| `AGENTS.md` / `.oxlintrc.json` | Agent rules + `@shadcn/lint` |

## Implementation model (shadcn)

1. **Tokens** → semantic CSS variables in `registry/default/globals.css`
2. **Atoms** → `registry/default/ui/*` (Button, Card, Input, Label, Sparkline, Meter, charts, …)
3. **Blocks / particles** → `blocks/*` (`demo-strip`, `viz-panel`), `particles/p-{name}-{N}.tsx` (cosscom/ui-style)
4. **Distribute** → `registry.json` + `npm run registry` → `public/r/*.json` **and** sync template UI (`scripts/sync-template-ui.mjs`)
5. **Enforce** → `npm run lint` (`@shadcn/lint`)
6. **Ship / demo live** → `templates/hci-web` on Cloudflare (`npm run pages:build`)
7. **Shared control chrome** → `registry/default/lib/control.ts` + `math.ts` (DRY focus/field/label + clamp helpers)

```bash
# From a consuming app with components.json:
npx shadcn@latest add https://your-cloudflare-host/r/theme.json
npx shadcn@latest add https://your-cloudflare-host/r/button.json
npx shadcn@latest add https://your-cloudflare-host/r/viz-panel.json
```

Or point a namespace at the published `/r/{name}.json` URL.

## Non-goals (for now)

- Soft / rounded marketing aesthetic
- Gray or elevated panel fills
- Gradient backgrounds
- Light theme
- Routine use of Instrument Serif
- Parallel multi-stack UI packages (Rails / Laravel / Go / Rust / Qt / Vite demo) — registry + `templates/hci-web` only

Update this file when tokens or implementation patterns change.

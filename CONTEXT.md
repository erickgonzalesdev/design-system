# HCI UI Systems — implementer context

Primary context for AI and human implementers. Prefer each system’s **`DESIGN.md`**. Cockpit: [`systems/cockpit/DESIGN.md`](systems/cockpit/DESIGN.md). Overview: [`SYSTEMS.md`](SYSTEMS.md).

## Product intent

Ship **ready-to-use UI systems** for web apps: design rules + shadcn components + a finished template — not a DIY kit of tokens alone.

## Core rules (Cockpit)

1. No rounded corners. All geometry is sharp (`border-radius: 0` / `--radius: 0`). Chart marks are squares, never circles. Thick filled marks use dim series fill (~40%) + full-chroma outline — never solid neon.
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. UI typeface: **Terminus** (sans + mono voice for the demo/template). Avoid Instrument Serif in default UI.
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. **Implement through shadcn/ui**: CSS variables (`--background`, `--primary`, …), Tailwind utilities, copyable registry components (`cn` + `cva`). Accessible primitives as needed — stay on the shadcn registry model (not a coss ui codebase).
6. Backgrounds are pure black (`#000000`) only. No gray fills. No gradient backgrounds. Separate regions with borders and signal color.
7. Edit `systems/cockpit/DESIGN.md` and/or `systems/cockpit/tokens.json` + `registry/cockpit/globals.css`, then run `npm run registry`.

## Source of truth

| Artifact | Role |
| --- | --- |
| `SYSTEMS.md` | Multi-system product map |
| `systems/cockpit/DESIGN.md` | Cockpit AI-readable design |
| `systems/cockpit/tokens.json` | Cockpit token values (legacy shadcn snapshot) |
| `tokens/` | DTCG 2025.10 values for docs and the site generator |
| `dsds/` | DSDS usage rules, component docs, and relationships |
| `registry/cockpit/` | shadcn theme, UI atoms, blocks, particles |
| `registry.json` / `public/r` | Installable registry catalog |
| `templates/cockpit-web` | Finished Next.js Cockpit app + `/gallery` |
| `AGENTS.md` / `.oxlintrc.json` | Agent rules + `@shadcn/lint` |

## Implementation model (shadcn)

1. **Tokens** → semantic CSS variables in `registry/cockpit/globals.css`
2. **Atoms** → `registry/cockpit/ui/*`
3. **Blocks / particles** → `blocks/*`, `particles/p-{name}-{N}.tsx`
4. **Distribute** → `registry.json` + `npm run registry` → `public/r/*.json` **and** sync template UI
5. **Enforce** → `npm run lint` (`@shadcn/lint`)
6. **Ship** → `templates/cockpit-web` on Cloudflare (`npm run pages:build`)

```bash
npx shadcn@latest add https://your-host/r/theme.json
npx shadcn@latest add https://your-host/r/button.json
npx shadcn@latest add https://your-host/r/viz-panel.json
```

## Non-goals (for now)

- Soft / rounded marketing aesthetic (for Cockpit)
- Gray or elevated panel fills
- Gradient backgrounds
- Light theme (Cockpit)
- Framing this repo as a coss ui clone
- Parallel multi-stack UI packages outside the shadcn + Next template path

Update this file when the product model or Cockpit patterns change.

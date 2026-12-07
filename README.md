# HCI Design System

Shared visual language for the HCI suite — usable from both **Qt** (native C++) and **React** (web / Tauri).

Brutalist / Swiss instrument aesthetic: sharp geometry, saturated signal colors, high information density.

## Quick start

```bash
npm install
npm run tokens    # regenerate CSS / TS / QSS from tokens/hci.tokens.json
npm run demo      # http://localhost:5173 — Workstation + Tokens views
```

## Repository layout

| Path | Purpose |
| --- | --- |
| `tokens/hci.tokens.json` | **Source of truth** for color, type, space, and geometry |
| `packages/css` | Generated CSS custom properties (`@hci/css`) |
| `packages/react` | React tokens + thin primitives (`@hci/react`) |
| `qt/` | Generated `hci.qss` + `hci.palette.json` for Qt |
| `demo/` | Token gallery / language proof |
| `CONTEXT.md` | Design rules for implementers |
| `scripts/generate-tokens.mjs` | JSON → CSS / TS / QSS |

## Principles

- **HCI-first.** Density and clarity for modal keyboard + mouse chording.
- **Brutalist / Swiss.** Sharp geometry; no decoration without information.
- **Functionalist.** Form follows function.
- **One language.** Same token roles across Qt and React.

## Constraints

- No rounded corners (`radius: 0`).
- Pure black backgrounds only (`#000000`) — no gray fills, no gradient backgrounds.
- No soft or pastel colors.
- Typography: **Geist** (sans) and **Geist Mono** (data). **Instrument Serif** only if strictly necessary.
- Dark theme only (for now).

## Status

v0.1 — concrete tokens, React CSS variables, Qt QSS/palette mapping, and a demo. Not a full component library.

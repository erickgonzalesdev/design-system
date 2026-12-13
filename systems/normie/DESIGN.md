---
version: alpha
name: Normie
description: Slightly altered default web-app UI — Geist/Vercel colors, Geist Mono type, radius 0 (Lyra/Sera-sharp). Shipped as shadcn theme + registry + finished Next.js template.
---

# Normie

Normie is a finished **UI system** for ordinary product apps: settings, dashboards, auth, tables — the “default good web app” look, deliberately boring in a useful way. It tracks **shadcn default** structure, **Geist / Vercel** color language, and **Geist Mono** as the UI face, with **radius 0** (sharp, like shadcn Lyra/Sera — no soft pills).

## Key characteristics

- Light-first with a proper dark theme (not dark-only)
- Vercel-ish neutrals: `#fafafa` paper, `#171717` ink / primary, soft borders `#ebebeb`
- Focus / signal blue `#006bff` (light) / `#47a8ff` (dark) for rings and selected emphasis
- **Geist Mono** for UI type (buttons, labels, body in the template) — technical but approachable
- **`--radius: 0`** everywhere — no rounded corners
- Familiar shadcn component shapes and density — only slightly altered from stock
- Cards and panels may use subtle surface lifts (`#ffffff` on `#fafafa`) — still sharp edges

## Typography

| Role | Face |
| --- | --- |
| Sans / UI / body | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace` |
| Mono / code | same stack |

Tracking slightly tight on larger sizes (`-0.01em`–`-0.02em`). Weights 400–600 only.

## Color (Geist / Vercel–inspired)

### Light

- Background `#fafafa` · Foreground `#171717`
- Card `#ffffff` · Muted `#f2f2f2` · Muted fg `#666666`
- Primary `#171717` · Primary fg `#ffffff`
- Border `#ebebeb` · Input `#e0e0e0` · Ring `#006bff`
- Destructive `#dc2626`

### Dark

- Background `#0a0a0a` · Foreground `#ededed`
- Card `#111111` · Muted `#1a1a1a` · Muted fg `#a1a1a1`
- Primary `#ededed` · Primary fg `#0a0a0a`
- Border `#2e2e2e` · Input `#3d3d3d` · Ring `#47a8ff`

### Charts

Neutral sequential / categorical OK — prefer muted blues/grays over Cockpit neon. Example: `#171717`, `#666666`, `#006bff`, `#47a8ff`, `#a1a1a1`.

```yaml
colors:
  canvas: "#fafafa"
  canvas-dark: "#0a0a0a"
  ink: "#171717"
  ink-dark: "#ededed"
  primary: "#171717"
  ring: "#006bff"
  border: "#ebebeb"
```

## Layout & composition

- Standard app shells: sidebar or top nav, content column, settings forms
- Default shadcn density; prefer clear hierarchy over instrument density
- Sharp separators; no soft shadow stacks — one quiet shadow max if needed for overlays

## Components (shadcn)

Stock shadcn patterns under `registry/normie/`, restyled with Normie tokens and `radius: 0`. Prefer familiar variants (`default`, `secondary`, `outline`, `ghost`, `destructive`) so the system feels “normal.”

## Do / don’t

**Do:** light+dark, Geist Mono, Vercel neutrals + blue ring, sharp corners, ordinary app IA.

**Don’t:** Cockpit neons, Tufte cream/serif, large border-radius, playful marketing gradients, purple-on-white AI cliché themes.

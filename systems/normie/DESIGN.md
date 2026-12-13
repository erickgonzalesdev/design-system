---
version: alpha
name: Normie
description: Default product UI based on shadcn preset buFzo9A — Lyra (sharp), Neutral, Geist, Phosphor. Shipped as shadcn theme + registry + finished Next.js template.
preset: buFzo9A
---

# Normie

Normie is a finished **UI system** for ordinary product apps: settings, dashboards, auth, tables — the “default good web app” look. It is based on shadcn preset **`buFzo9A`**:

| Field | Value |
| --- | --- |
| Style | **Lyra** (boxy / sharp) |
| Base / theme / charts | **Neutral** |
| Font | **Geist** (heading inherits) |
| Radius | **0** (none — force sharp) |
| Icons | **Phosphor** |
| Menu | Default / Bold |

Source: [ui.shadcn.com/create?preset=buFzo9A](https://ui.shadcn.com/create?preset=buFzo9A). Re-apply with `npx shadcn@latest init --preset buFzo9A` (or `apply`) when expanding the registry.

## Key characteristics

- Light + dark Neutral oklch surfaces (shadcn stock, not custom Vercel blues)
- **Geist** sans for UI; Geist Mono only for code / `font-mono`
- **`--radius: 0`** + Lyra `rounded-none` atoms — no soft corners
- Primary near-black (light) / near-white (dark); accent mirrors primary
- Charts are gray sequential (no hue)
- Familiar shadcn density and variants

## Typography

| Role | Face |
| --- | --- |
| Sans / UI / body / heading | `"Geist", ui-sans-serif, system-ui, sans-serif` |
| Mono / code | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace` |

Weights 400–600. Tracking slightly tight on larger sizes.

## Color (shadcn Neutral / buFzo9A)

CSS uses **oklch** from the preset. Approximate intent:

### Light

- Background `oklch(1 0 0)` · Foreground `oklch(0.145 0 0)`
- Card / popover white · Muted / secondary `oklch(0.97 0 0)` · Muted fg `oklch(0.556 0 0)`
- Primary / accent `oklch(0.205 0 0)` · on-primary `oklch(0.985 0 0)`
- Border / input `oklch(0.922 0 0)` · Ring `oklch(0.708 0 0)`
- Destructive `oklch(0.577 0.245 27.325)`
- Charts: gray ladder `0.87` → `0.269`

### Dark

- Background `oklch(0.145 0 0)` · Foreground `oklch(0.985 0 0)`
- Card / popover `oklch(0.205 0 0)` · Muted / secondary `oklch(0.269 0 0)`
- Primary / accent `oklch(0.922 0 0)` · on-primary `oklch(0.205 0 0)`
- Border `oklch(1 0 0 / 10%)` · Input `oklch(1 0 0 / 15%)` · Ring `oklch(0.556 0 0)`
- Destructive `oklch(0.704 0.191 22.216)`

```yaml
preset: buFzo9A
style: lyra
baseColor: neutral
font: geist
radius: 0
iconLibrary: phosphor
```

## Layout & composition

- Standard app shells: sidebar or top nav, content column, settings forms
- Lyra density (compact controls, `text-xs` buttons)
- Sharp separators; quiet borders — no soft shadow stacks

## Components (shadcn)

Lyra-shaped atoms under `registry/normie/` with Normie Neutral tokens. Prefer stock variants (`default`, `secondary`, `outline`, `ghost`, `destructive`, `link`). Icons from **Phosphor** when adding chrome.

## Do / don’t

**Do:** stay on `buFzo9A` Neutral/Lyra/Geist, radius 0, Phosphor, light+dark, ordinary app IA.

**Don’t:** Cockpit neons, Utopia cream/serif, blue focus rings from older Normie drafts, Geist Mono as the UI face, large border-radius.

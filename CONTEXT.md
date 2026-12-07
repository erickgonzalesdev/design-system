# Design System Context

Primary context file for AI and human implementers. Load this when working on UI in either the Qt or React codebase.

## Core Rules

1. No rounded corners. All geometry is sharp (`border-radius: 0`).
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. Sans-serif: **Geist**. Mono: **Geist Mono**. Serif: **Instrument Serif** (sparingly).
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. The same tokens and visual rules must be expressible in both Qt and React.
6. **Edit `tokens/hci.tokens.json`, then run `npm run tokens`.** Do not hand-edit generated CSS/QSS/TS.

## Source of truth

| Artifact | Role |
| --- | --- |
| `tokens/hci.tokens.json` | Canonical token values |
| `packages/css/hci-tokens.css` | CSS variables for web / React |
| `packages/react` | TS token object + thin primitives (`Button`, `Panel`, `Label`) |
| `qt/hci.qss` | Qt Style Sheets |
| `qt/hci.palette.json` | QPalette role map + custom accent/status/data |

## Concrete palette (v0.1)

Instrument / mission-control dark:

| Role | Token | Value |
| --- | --- | --- |
| Background | `color.background.base` | `#070809` |
| Surface | `color.surface.0`…`3` | `#0D0F11` → `#252B32` |
| Border | `color.border.default` | `#3D4650` |
| Foreground | `color.foreground.primary` | `#E6E9ED` |
| Accent | `color.accent.default` | `#FFB000` (phosphor amber) |
| Success / Warning / Error / Info | `color.status.*` | `#00E676` / `#FFD600` / `#FF1744` / `#00B0FF` |
| Data | `color.data.1`…`6` | green, cyan, amber, red, magenta, white |

Avoid gradients unless they carry quantitative information. Prefer solid fills and sharp edges.

## Typography

| Role | Family | Use |
| --- | --- | --- |
| Primary | Geist | UI text, labels |
| Mono | Geist Mono | Timestamps, meters, channel IDs (tabular nums) |
| Secondary | Instrument Serif | Rare titles / emphasis only |

Scale (dense): `2xs` 10 → `4xl` 32. See `fontSize` in the token file.

## Spacing & geometry

- Spacing scale: 2, 4, 6, 8, 12, 16, 20, 24, 32… (`spacing.1`…`12`)
- Control heights: 20 / 24 / 28 / 32
- Radius: **always 0**
- Favor density over generous padding

## Interaction surface

Visual design must support:

- Modal keyboard navigation (clear mode indicators, sharp high-contrast focus rings using `color.border.focus`)
- Mouse chording and modifier combinations (visible affordances; never hover-only)
- High density (multiple simultaneous data views, timelines, inspectors)

## Qt implementation

- Load `qt/hci.qss` for widget chrome.
- Map `qt/hci.palette.json` → `QPalette`.
- Custom widgets: sharp pens, solid fills; no style hints that introduce rounding.
- Embed or require Geist / Geist Mono / Instrument Serif.

## React implementation

```ts
import "@hci/css"; // or "@hci/react/styles.css"
import { HciProvider, Button, Panel, Label, hciTokens } from "@hci/react";
```

- CSS custom properties mirror token paths: `--hci-color-accent-default`
- Global rule forces `border-radius: 0`
- Theme provider exposes the same role names as Qt
- For dense interactive views, prefer canvas/SVG with sharp rendering when precision matters

## Shared token shape

```json
{
  "color": { "background": {}, "surface": {}, "border": {}, "foreground": {}, "accent": {}, "status": {}, "data": {} },
  "font": { "sans": "Geist…", "serif": "Instrument Serif…", "mono": "Geist Mono…" },
  "radius": { "none": "0px" },
  "spacing": { "1": "2px", "4": "8px", "6": "16px" }
}
```

## Non-goals (for now)

- Full component library
- Light theme
- Rounded or soft aesthetic
- Animation that reduces clarity or density

Update this file when tokens or implementation patterns change.

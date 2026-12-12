---
version: alpha
name: HCI
description: Brutalist / Swiss instrument design system for dense HCI surfaces. Pure black, radius 0, Geist-first, saturated signal color. Implemented as a shadcn/ui theme + registry.
---

# HCI Design System

HCI is a workstation language — modal keyboard + mouse chording, dense inspectors, and high-contrast signal. The page is pure black (`{colors.canvas}` `#000000`). Regions are separated with hairline borders and amber signal color, never with gray fills or decorative gradients. Geometry is sharp: every corner is `{rounded.none}` `0px`.

Type is the second decisive voice. **Geist** carries display, body, and labels. **Geist Mono** carries data, frame counters, and technical captions. **Instrument Serif** exists in the token set but is almost never used — default UI stays sans.

Primary voltage is amber signal (`{colors.primary}` `#FFB000`), not a soft brand blue. Default chrome stays black-on-black with a visible border; accent/primary fills flip to amber with black ink.

## Key Characteristics

- Pure black canvas only — no gray fills, no elevated panel fills, no gradient backgrounds
- Radius 0 everywhere — sharp geometry is non-negotiable
- Amber signal primary for high-emphasis actions; bordered ghost chrome for everything else
- Uppercase wide-tracked labels for instrument chrome; mono for data
- Same tokens expressible as shadcn CSS variables (`--background`, `--primary`, …) and as `@hci/*` consumers

### Marketing chrome (Plasticity-inspired)

Borrow structure from [Plasticity](https://www.plasticity.xyz/) — not their lime/cyan/magenta accents:

- **Swatch tabs** — tiny solid color square before mono uppercase nav / section labels
- **Tag boxes** — 1px outline mono tags (“THE CASE FOR…”) with a leading swatch
- **Page frame** — centered column with vertical hairline side rules
- **Section rules** — horizontal hairlines capped with small colored end squares
- **Headline weight** — large display at weight 400, not heavy marketing bold
- Keep HCI amber instrument hues only (white / orange / amber / red / yellow / ink)

## Colors

### Brand & Accent

- Signal (`{colors.primary}` — `#FFB000`): High-emphasis actions, armed states, focus rings, accent labels.
- Signal Strong (`{colors.primary-strong}` — `#FF6A00`): Hover / pressed primary.
- On Primary (`{colors.on-primary}` — `#000000`): Ink on amber fills.

### Surface

- Canvas (`{colors.canvas}` — `#000000`): Page, cards, panels, popovers — all pure black.
- Border (`{colors.border}` — `#3D4650`): Default hairline rules and control chrome.
- Border Subtle (`{colors.border-subtle}` — `#2A3139`): Quiet dividers.
- Border Strong (`{colors.border-strong}` — `#6B7785`): Hover / emphasis borders.
- Focus (`{colors.focus}` — `#FFB000`): Focus outlines (same as signal).

### Text

- Ink (`{colors.ink}` — `#E6E9ED`): Primary readable text on black.
- Body (`{colors.body}` — `#B0B8C1`): Secondary copy.
- Mute (`{colors.mute}` — `#7A8490`): Labels, placeholders, de-emphasized chrome.

### Semantic

Stay inside the amber instrument family — no mint green, teal/cyan, or soft magenta.

- Success (`{colors.success}` — `#FFD600`): Hard yellow confirm.
- Warning (`{colors.warning}` — `#FF6A00`): Signal-strong orange caution.
- Error (`{colors.error}` — `#FF1744`)
- Info (`{colors.info}` — `#E6E9ED`): Ink white — informational without a soft blue.

### Data

Chart series are the same instrument board: white / orange / amber / red / yellow / body grey. No green, teal, or magenta. Prefer hairline (`1px`) strokes and small square marks.

```yaml
colors:
  canvas: "#000000"
  ink: "#E6E9ED"
  body: "#B0B8C1"
  mute: "#7A8490"
  border: "#3D4650"
  border-subtle: "#2A3139"
  border-strong: "#6B7785"
  focus: "#FFB000"
  primary: "#FFB000"
  primary-strong: "#FF6A00"
  on-primary: "#000000"
  success: "#FFD600"
  warning: "#FF6A00"
  error: "#FF1744"
  info: "#E6E9ED"
  data-1: "#FFFFFF"
  data-2: "#FF6A00"
  data-3: "#FFB000"
  data-4: "#FF1744"
  data-5: "#FFD600"
  data-6: "#B0B8C1"
```

## Typography

### Font Family

1. **Geist** — every display, body, button, and label. Working weights 400 / 500 / 600.
2. **Geist Mono** — frame counters, terminal-like readouts, data tables. Prefer tabular nums.
3. **Instrument Serif** — reserved; do not use in default UI.

### Hierarchy

| Token | Size | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `{typography.display-xl}` | 32px | 600 | -0.02em | Rare page titles |
| `{typography.display-md}` | 24px | 600 | -0.02em | Section heads |
| `{typography.display-sm}` | 20px | 600 | -0.02em | Panel titles |
| `{typography.body-lg}` | 16px | 400 | 0 | Lead copy |
| `{typography.body-md}` | 14px | 400 | 0 | Default UI copy |
| `{typography.body-sm}` | 12px | 400 | 0.06em | Dense secondary |
| `{typography.label}` | 11–12px | 500 | 0.08em | Uppercase instrument labels |
| `{typography.button}` | 12–13px | 500–600 | 0.06em | Button labels (uppercase) |
| `{typography.code}` | 12px | 400 | 0.06em | Mono data / captions |

### Principles

- Uppercase + wide tracking for chrome labels and buttons
- Mono for anything that reads as instrument data
- No soft marketing display type; density over flourish

```yaml
typography:
  display-xl:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  display-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  body-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0.06em
  label:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0.08em
  button:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.06em
  code:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0.06em
```

## Layout

### Spacing

Base unit is 2px with a dense instrument scale (not marketing whitespace).

```yaml
spacing:
  0: 0px
  1: 2px
  2: 4px
  3: 6px
  4: 8px
  5: 12px
  6: 16px
  7: 20px
  8: 24px
  9: 32px
  10: 40px
  11: 48px
  12: 64px
```

### Whitespace Philosophy

Tight interiors, hard borders. Prefer information density over breathing room. Separate regions with `{colors.border}`, never with gray surface steps.

## Elevation & Depth

| Level | Treatment | Use |
| --- | --- | --- |
| 0 — Flat black | No shadow, no fill change | Default page and panels |
| 1 — Hairline | 1px `{colors.border}` | Cards, panels, inputs, buttons |
| 2 — Strong hairline | 1px `{colors.border-strong}` | Hover chrome |
| 3 — Focus ring | 2px `{colors.focus}` outline | Keyboard focus |

No drop shadows. No soft elevation. Depth is border + signal color only.

## Shapes

```yaml
rounded:
  none: 0px
  full: 0px
```

Every interactive and container edge is sharp. Do not introduce pills, soft cards, or rounded-full chips.

## Components

### Buttons

`button-primary` — amber fill, black ink, uppercase.

- Background `{colors.primary}`, text `{colors.on-primary}`, shape `{rounded.none}`, label `{typography.button}`.

`button-secondary` — black fill, ink text, hairline border.

- Background `{colors.canvas}`, text `{colors.ink}`, border `{colors.border}`, shape `{rounded.none}`.

`button-ghost` — transparent, secondary ink; gains border on hover.

### Cards & Panels

`card` / `panel` — pure black surface, 1px border, no radius, no shadow. Padding `{spacing.5}`–`{spacing.6}`.

### Form

`input` — black fill, mono type, hairline border, amber focus ring. Height ~24–28px for dense HCI.

### Labels

`label` — uppercase, wide tracking, secondary or accent ink.

### Demo Strip

`demo-strip` — interactive workstation strip: mode tabs, arm/disarm, capture counter. Composes button + label + mono data.

### Visualization

Instrument data viz stays on the pure-black canvas: hairline frames, mono captions, and saturated `{colors.data-*}` / `--chart-*` series. No gray plot fills, no rounded chart chrome, no soft area gradients (sparklines may use a low-opacity series wash only). **Marks are squares, never circles.** Strokes use butt caps and miter joins — no round linecaps/linejoins.

| Atom | Role |
| --- | --- |
| `chart` | Frame, legend, series helpers, linear scales |
| `sparkline` | Compact SVG trend in metric tiles |
| `meter` | Level / progress track with ticks |
| `bar-chart` | Horizontal categorical bars |
| `line-chart` | Multi-series polyline with grid |
| `timeline` | Vertical event stream |
| `heat-strip` | Discrete intensity cells |

`viz-panel` — composed block for console surfaces (sparks + meters + charts + timeline + heat strip).

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.none}"
    typography: "{typography.button}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
    typography: "{typography.button}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.body}"
    rounded: "{rounded.none}"
    typography: "{typography.button}"
  card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
    padding: "{spacing.6}"
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
    typography: "{typography.code}"
  label:
    textColor: "{colors.body}"
    typography: "{typography.label}"
  badge:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
    typography: "{typography.label}"
  demo-strip:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
    padding: "{spacing.5}"
  chart-frame:
    backgroundColor: "{colors.canvas}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
  sparkline:
    stroke: "{colors.data-3}"
    rounded: "{rounded.none}"
  meter:
    trackBorder: "{colors.border}"
    fill: "{colors.data-3}"
    rounded: "{rounded.none}"
  bar-chart:
    fill: "{colors.data-1}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
  line-chart:
    stroke: "{colors.data-1}"
    grid: "{colors.border}"
    rounded: "{rounded.none}"
  timeline:
    marker: "{colors.data-3}"
    borderColor: "{colors.border}"
  heat-strip:
    cells: "{colors.data-1}…{colors.data-4}"
    borderColor: "{colors.border}"
    rounded: "{rounded.none}"
```

## shadcn / Tailwind mapping

HCI ships as a **shadcn/ui theme + registry**. Semantic CSS variables map as:

| shadcn token | HCI value |
| --- | --- |
| `--background` / `--card` / `--popover` | `{colors.canvas}` |
| `--foreground` / `--card-foreground` | `{colors.ink}` |
| `--primary` | `{colors.primary}` |
| `--primary-foreground` | `{colors.on-primary}` |
| `--secondary` | `{colors.canvas}` |
| `--muted-foreground` | `{colors.mute}` |
| `--accent` | `{colors.primary}` |
| `--destructive` | `{colors.error}` |
| `--border` / `--input` | `{colors.border}` |
| `--ring` | `{colors.focus}` |
| `--radius` | `0` |

Install path: copy `DESIGN.md` into the agent context, add the `@hci` registry, then `npx shadcn@latest add @hci/theme` / `@hci/button` / blocks.

## Do / Don't

**Do**

- Keep backgrounds `#000000`
- Use borders and amber signal to separate regions
- Prefer uppercase instrument labels and mono data
- Compose denser blocks from the registry atoms

**Don't**

- Add gray fills, soft elevation, or gradient backgrounds
- Round corners
- Introduce a second brand accent
- Default to Instrument Serif

## Known Gaps

- Advanced interactive charts (brush zoom, live streaming sockets) are left to app code on top of these atoms
- Multi-stack (Rails, Laravel, Go, Rust) packages remain token consumers; new UI work prefers the shadcn registry path
- Light theme is intentionally omitted

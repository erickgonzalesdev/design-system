---
version: alpha
name: Cockpit
description: Opinionated HUD / instrument UI system for dense web apps. Pure black, radius 0, Terminus, saturated signal color. Shipped as shadcn theme + registry + finished Next.js template.
---

# Cockpit

Cockpit is a finished **UI system** (design + shadcn components + app template) for dense workstation / HUD surfaces — modal keyboard + mouse chording, inspectors, and high-contrast signal. The page is pure black (`{colors.canvas}` `#000000`). Geometry is sharp: every corner is `{rounded.none}` `0px`. Composition is **minimal and text-first**: prefer type, whitespace, and hierarchy over boxed chrome, icon rows, accent swatches, and outline clusters.

Type is the decisive voice. **Terminus** carries display, body, buttons, labels, data, and technical captions. **Instrument Serif** is almost never used.

**Icons (when needed):** Cockpit does not use Lucide, Phosphor, or SVG pictograms for chrome. Prefer type alone. When a mark is truly necessary, use **Terminus Unicode glyphs** via `Icon` / `cockpitGlyphs` (`✓` `×` `▼` `→` `■` …) — the same face as the UI, never a second icon library. Data-viz geometry (chart polylines, meters) stays SVG; that is not “icons.”

Primary CTA is quiet white (`{colors.primary}` `#FFFFFF`) with black ink. Secondary actions are outline or ghost — no neon billboard fills. Saturated hues stay in **data series and status**, not wayfinding.

## Key Characteristics

- Pure black canvas only — no gray fills, no elevated panel fills, no gradient backgrounds
- Radius 0 everywhere — sharp geometry is non-negotiable
- Minimal / text-centric layouts — hairlines only when structure needs them
- White primary CTAs; quiet secondary / ghost actions
- Uppercase mono labels used sparingly as eyebrows, not boxed tags
- Same tokens expressible as shadcn CSS variables (`--background`, `--primary`, …) and as shadcn registry consumers

### Marketing / gallery composition

- **Headline weight** — large display at weight 400
- **Eyebrows** — plain mono uppercase, no outline box, no leading swatch
- **Nav** — text links; no colored square markers
- **Section breaks** — plain hairlines or whitespace; no colored end caps
- **CTAs** — white primary, outline/ghost secondary; no trailing `›` decoration
- **Data accents** (charts only) — Plasticity board lime `#68FF21`, cyan `#3FD2FB`, amber `#FFB801`, magenta `#F365FF`, plus instrument red `#FF3B30`. Warning orange `#FF7121` stays in status. Intensity / heat ramps use green → amber → red.

## Colors

### Brand & Accent

- Primary (`{colors.primary}` — `#FFFFFF`): Quiet white CTAs and focus rings.
- Primary Strong (`{colors.primary-strong}` — `#FFFFFF`): Same family; avoid neon confirm fills in chrome.
- On Primary (`{colors.on-primary}` — `#000000`): Ink on white fills.

### Surface

- Canvas (`{colors.canvas}` — `#000000`): Page, cards, panels, popovers — all pure black.
- Border (`{colors.border}` — `#3D4650`): Default hairline rules and control chrome.
- Border Subtle (`{colors.border-subtle}` — `#2A3139`): Quiet dividers.
- Border Strong (`{colors.border-strong}` — `#6B7785`): Hover / emphasis borders.
- Focus (`{colors.focus}` — `#FFFFFF`): Focus outlines (same as primary).

### Text

- Ink (`{colors.ink}` — `#FFFFFF`): Primary readable text on black.
- Body (`{colors.body}` — `#A1A1A1`): Secondary copy.
- Mute (`{colors.mute}` — `#A1A1A1`): Labels, placeholders, de-emphasized chrome.

### Semantic

- Success (`{colors.success}` — `#68FF21`)
- Warning (`{colors.warning}` — `#FF7121`)
- Error (`{colors.error}` — `#FF3B30`)
- Info (`{colors.info}` — `#A1A1A1`)

### Data

Chart series use Plasticity hues readable on black: lime / cyan / amber / red / magenta (`--chart-1`…`--chart-5`). Prefer **fine series strokes** (`0.85px` via `chartStrokeProps`) and small square marks — colored polylines sit just under chrome hairlines. **Every thick filled mark** (bars, meters, heat cells, plot squares, legend/timeline swatches) uses **dim series fill (~40%) + full-chroma 1px outline** — never a solid neon slab. Only thin polylines stay solid stroke. Intensity scales (heat strips, level ramps) should be sequential green → amber → red — do not use the full categorical set as a heat map. Do not reuse series colors as marketing chrome.

```yaml
colors:
  canvas: "#000000"
  ink: "#FFFFFF"
  body: "#A1A1A1"
  mute: "#A1A1A1"
  border: "#3D4650"
  border-subtle: "#2A3139"
  border-strong: "#6B7785"
  focus: "#FFFFFF"
  primary: "#FFFFFF"
  primary-strong: "#FFFFFF"
  on-primary: "#000000"
  success: "#68FF21"
  warning: "#FF7121"
  error: "#FF3B30"
  info: "#A1A1A1"
  data-1: "#68FF21"
  data-2: "#3FD2FB"
  data-3: "#FFB801"
  data-4: "#FF3B30"
  data-5: "#F365FF"
  data-6: "#FFFFFF"
```

## Typography

### Font Family

1. **Terminus** — every display, body, button, and label. Working weights 400 / 500 / 600.
2. **Terminus** — frame counters, terminal-like readouts, data tables. Prefer tabular nums.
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
    fontFamily: Terminus
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  display-md:
    fontFamily: Terminus
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  display-sm:
    fontFamily: Terminus
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Terminus
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  body-md:
    fontFamily: Terminus
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  body-sm:
    fontFamily: Terminus
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: 0.06em
  label:
    fontFamily: Terminus
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0.08em
  button:
    fontFamily: Terminus
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.06em
  code:
    fontFamily: "Terminus"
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

Prefer type hierarchy and whitespace over nested boxes. Use `{colors.border}` sparingly for true structure (header rule, section break, interactive control). Never separate regions with gray surface steps.

## Elevation & Depth

| Level | Treatment | Use |
| --- | --- | --- |
| 0 — Flat black | No shadow, no fill change | Default page and panels |
| 1 — Hairline | 1px `{colors.border}` | Cards, panels, inputs, buttons |
| 2 — Strong hairline | 1px `{colors.border-strong}` | Hover chrome |
| 3 — Focus ring | 2px `{colors.focus}` outline | Keyboard focus |

No drop shadows. No soft elevation. Depth is typography and occasional hairlines — not nested outline cages.

## Shapes

```yaml
rounded:
  none: 0px
  full: 0px
```

Every interactive and container edge is sharp. Do not introduce pills, soft cards, or rounded-full chips.

## Components

### Buttons

`button-primary` — white fill (`#FFFFFF`), black ink, uppercase mono.

- Background `{colors.primary}`, text `{colors.on-primary}`, shape `{rounded.none}`, label `{typography.button}`.

`button-secondary` — transparent fill, ink text, hairline border.

- Background transparent, text `{colors.ink}`, border `{colors.border}`, shape `{rounded.none}`.

`button-ghost` — transparent, secondary ink; brightens text on hover (no hover outline box).

### Cards & Panels

`card` / `panel` — pure black surface, **no default border cage**, no radius, no shadow. Prefer spacing over nested outlines; hairlines only when a control truly needs an edge.

### Form

`input` / `textarea` / `select` — black fill, mono type, hairline border, white focus ring. Dense heights (~24–28px for single-line).

`checkbox` / `radio-group` / `switch` / `toggle` — Base UI primitives, **sharp geometry** (no pills). Checked / pressed states use white primary. Checkbox check uses Terminus `✓`.

`icon` — Terminus Unicode glyph atom (`cockpitGlyphs`). Use sparingly; never Lucide/emoji.

`field` — label + control + description / error stack.

### Labels

`label` — uppercase, wide tracking, secondary or accent ink.

### Feedback & chrome

`alert` — hairline status callout (default / destructive / success / warning).  
`skeleton` — bordered pulse placeholder (no gray fill wash).  
`empty` — centered empty-state composition.  
`kbd` — mono key chrome.  
`avatar` — square identity mark.  
`breadcrumb` — path hierarchy.  
`table` — dense mono data grid.  
`tabs` — underline Base UI tabs (text-first, no segmented pill bar).  
`progress` — value-band only (dim fill + outline); no empty track.  
`dialog` / `tooltip` / `collapsible` — Base UI overlays and disclosure, sharp popups.

### Demo Strip

`demo-strip` — interactive workstation strip: mode tabs, arm/disarm, capture counter. Composes button + label + mono data.

Cockpit uses a shadcn registry shape (ui / particles / blocks). Interactive atoms use accessible primitives (currently Base UI) styled for Cockpit — not a port of another component library.

### Visualization

Instrument data viz stays on the pure-black canvas: hairline frames, mono captions, and saturated `{colors.data-*}` / `--chart-*` series. No gray plot fills, no rounded chart chrome. **System rule — thick fill + outline:** any filled square/rect thicker than a hairline stroke (meters, bars, heat cells, line/sparkline plot marks, legend chips, timeline markers, color swatches) uses **dim series fill (~40% opacity) + full-chroma 1px outline** via `chartThickBandProps` / `chartThickMarkClass` — never a solid neon slab. Progress meters/bars show the **value band only** — no empty or unfinished track. Thin polylines stay solid full-chroma stroke with no fill at **`0.85px`** (`chartSeriesStrokeWidth`) — not a heavy neon tube, not a vanishing hairline. Sparklines may use a low-opacity area wash under the line. **Marks are squares, never circles.** Strokes use butt caps and miter joins — no round linecaps/linejoins.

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
    strokeWidth: "0.85px"
    marker: "dim fill (~40%) + full outline"
    rounded: "{rounded.none}"
  meter:
    track: none
    fill: "dim {colors.data-*} (~40%)"
    stroke: "full {colors.data-*}"
    rounded: "{rounded.none}"
  bar-chart:
    track: none
    fill: "dim {colors.data-*} (~40%)"
    stroke: "full {colors.data-*}"
    rounded: "{rounded.none}"
  line-chart:
    stroke: "{colors.data-1}"
    strokeWidth: "0.85px"
    mark: "square · dim fill (~40%) + full outline"
    grid: "{colors.border}"
    rounded: "{rounded.none}"
  timeline:
    marker: "square · dim fill (~40%) + full outline"
    borderColor: "{colors.border}"
  heat-strip:
    cells: "{colors.data-1} → {colors.data-3} → {colors.data-4}"
    fill: "dim series (~40%)"
    stroke: "full series"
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
- Lead with type and whitespace; hairlines only when structure needs them
- Prefer uppercase instrument labels and mono data (sparingly)
- Keep saturated color in data/status, not marketing chrome
- Give every thick filled data mark dim fill + full outline (`chartThickBandProps` / `chartThickMarkClass`)

**Don't**

- Add gray fills, soft elevation, or gradient backgrounds
- Round corners
- Cage content in nested outline boxes, tag boxes, or accent-swatch wayfinding
- Paint thick data marks as solid neon slabs (always outline + dim fill)
- Default to Instrument Serif

## Known Gaps

- Advanced interactive charts (brush zoom, live streaming sockets) are left to app code on top of these atoms
- Remaining app surface (menu, combobox, command, sheet, sidebar, toast, calendar, …) still expanding
- Light theme is intentionally omitted

# Design System Context

Primary context file for AI and human implementers. Load this when working on UI in Qt, React, Rails/Hotwire, or SvelteKit codebases.

## Core Rules

1. No rounded corners. All geometry is sharp (`border-radius: 0`).
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. Sans-serif: **Geist**. Mono: **Geist Mono**. Serif: **Instrument Serif** only when strictly necessary — default UI never uses it.
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. The same tokens and visual rules must be expressible in Qt, React, Rails/Hotwire, and SvelteKit.
6. **Edit `tokens/hci.tokens.json`, then run `npm run tokens`.** Do not hand-edit generated CSS/QSS/TS.
7. Backgrounds are pure black (`#000000`) only. No gray fills. No gradient backgrounds. Separate regions with borders and signal color.

## Source of truth

| Artifact | Role |
| --- | --- |
| `tokens/hci.tokens.json` | Canonical token values |
| `packages/css/hci-tokens.css` | CSS variables |
| `packages/css/hci-components.css` | Shared `.hci-*` chrome classes |
| `packages/react` | React primitives (`Button`, `Panel`, `Label`) |
| `packages/svelte` | Svelte 5 / SvelteKit primitives |
| `packages/rails` | Rails engine: helpers, ERB, Stimulus |
| `qt/hci.qss` | Qt Style Sheets |
| `qt/hci.palette.json` | QPalette role map + custom accent/status/data |

## Concrete palette (v0.1)

Instrument / mission-control black:

| Role | Token | Value |
| --- | --- | --- |
| Background / Surface | `color.background.*`, `color.surface.*` | `#000000` (all levels) |
| Border | `color.border.default` | `#3D4650` |
| Foreground | `color.foreground.primary` | `#E6E9ED` |
| Accent | `color.accent.default` | `#FFB000` (phosphor amber) |
| Success / Warning / Error / Info | `color.status.*` | `#00E676` / `#FFD600` / `#FF1744` / `#00B0FF` |
| Data | `color.data.1`…`6` | green, cyan, amber, red, magenta, white |

Surface levels exist for API parity across stacks but all resolve to black — hierarchy is borders and accent, never gray panels. **No gradient backgrounds.** Solid fills only.

## Typography

| Role | Family | Use |
| --- | --- | --- |
| Primary | Geist | All UI text, labels, titles |
| Mono | Geist Mono | Timestamps, meters, channel IDs (tabular nums) |
| Serif | Instrument Serif | Almost never — only when a rare exception is explicitly required |

Default every heading and control to Geist. Do not reach for serif for brand, section titles, or chrome.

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
- Prefer shared `.hci-*` classes when possible so Rails/Svelte stay aligned

## Rails + Hotwire implementation

```ruby
# Gemfile
gem "hci-design-system", path: "../design-system/packages/rails"
```

```erb
<%= hci_stylesheet_tags %>
<%= hci_button "Capture", variant: :accent %>
<%= hci_panel do %>
  <%= hci_label "Inspector" %>
<% end %>
```

Stimulus: `hci--mode`, `hci--arm`. See `packages/rails/README.md`.

## SvelteKit implementation

```svelte
<script lang="ts">
  import "@hci/css";
  import { Button, Panel, Label, hciTokens } from "@hci/svelte";
</script>

<Panel>
  <Label>Inspector</Label>
  <Button variant="accent">Capture</Button>
</Panel>
```

See `packages/svelte/README.md`.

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
- Gray or elevated panel fills
- Gradient backgrounds
- Routine use of Instrument Serif
- Animation that reduces clarity or density

Update this file when tokens or implementation patterns change.

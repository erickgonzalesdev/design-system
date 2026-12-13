---
version: alpha
name: Utopia
description: Scholastic, Tufte-influenced UI system for dense reading and data. Cream paper, serif body, high data-ink, margin notes. Shipped as shadcn theme + registry + finished Next.js template.
---

# Utopia

Utopia is a finished **UI system** (design + shadcn components + app template) for apps that should feel like a quiet academic instrument — clear prose, honest charts, and chrome that stays out of the way. It is influenced by [Edward Tufte’s handout style](https://edwardtufte.github.io/tufte-css/) and Tufte-minded data viz practice ([tufte-data-viz](https://github.com/caylent/tufte-data-viz)), plus a light utopian-scholastic mood: calm, literate, never costume-y.

**Not** parchment LARP, not “dark academia” moodboard, not decorative drop caps. Prefer restraint.

## Key characteristics

- Off-white paper canvas `#fffff8` (never pure `#ffffff`); dark `#151515` — never pure black
- Ink `#111111` on paper; `#dddddd` on dark
- **Serif** for body, titles, and data labels (ET Book / Source Serif 4 / Palatino stack)
- Quiet **sans** only for small UI chrome and axis ticks (Gill Sans–like / system-ui)
- Radius `0` — sharp geometry
- Hairline rules (`#cccccc` / `#444444`); no heavy boxes, no gray panel fills as decoration
- High **data-ink ratio**: thin series, direct labels, no legends by default, no chartjunk
- **Margin notes / sidenotes** are first-class layout, not afterthought tooltips
- Primary actions are quiet ink fills or underlined text links — not neon CTAs

## Typography

| Role | Face |
| --- | --- |
| Body / titles / data labels | `"Source Serif 4", "ET Book", Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif` |
| UI chrome / ticks | `"Gill Sans", "Gill Sans MT", Calibri, system-ui, sans-serif` |
| Code | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |

Body size ~15–16px with generous leading (~1.4–1.5). Titles weight 400; `h2`/`h3` may be italic. Prefer small-caps for “new thought” lead-ins sparingly.

## Color

### Surfaces & ink

- Canvas (`{colors.canvas}` — `#fffff8` light / `#151515` dark)
- Ink (`{colors.ink}` — `#111111` / `#dddddd`)
- Mute (`{colors.mute}` — `#666666` / `#999999`)
- Rule (`{colors.rule}` — `#cccccc` / `#444444`)

### Semantic

- Danger / highlight accent: `#e41a1c` light / `#fc8d62` dark (use sparingly)
- Focus ring: ink or a single quiet blue — never rainbow chrome

### Data (Tufte-minded)

Default series is **gray** `#666666` / `#999999`. One accent for emphasis. Categorical max 4: steel `#4e79a7`, tangerine `#f28e2b`, coral `#e15759`, sage `#76b7b2`. Sequential / diverging as needed; never rainbow.

```yaml
colors:
  canvas: "#fffff8"
  canvas-dark: "#151515"
  ink: "#111111"
  ink-dark: "#dddddd"
  mute: "#666666"
  rule: "#cccccc"
  highlight: "#e41a1c"
  data-default: "#666666"
  data-1: "#4e79a7"
  data-2: "#f28e2b"
  data-3: "#e41a1c"
  data-4: "#76b7b2"
  data-5: "#666666"
```

## Layout & composition

- Prefer a **measure** (~55% width for prose) with a **margin column** for notes and captions
- Full-bleed figures are intentional exceptions
- Epigraphs, sidenotes, and figcaptions are system patterns — implement as atoms/blocks, don’t fake with floating cards
- Whitespace over boxes; one hairline when structure needs it

## Visualization (functional difference vs Cockpit)

Cockpit charts are dense instrument marks. Utopia charts follow Tufte defaults:

1. No top/right spines  
2. Direct labels > legends  
3. No gridlines by default (or horizontal-only at ≤12% opacity)  
4. Range-frame axes when possible  
5. Titles state findings, not axis names  
6. Background `#fffff8` / `#151515`  
7. Serif on chart titles and labels  

## Components (shadcn)

Implement through shadcn CSS variables and registry atoms under `registry/utopia/`. Interactive atoms use accessible primitives compatible with the shadcn model. Style for paper, serif body, sharp corners — not Cockpit’s pure-black HUD.

## Do / don’t

**Do:** cream paper, serif prose, margin notes, gray-first charts, quiet chrome, light + dark.

**Don’t:** pure white/black canvases, rounded marketing cards, neon accents as brand, decorative serifs/ornaments, pie charts by default, dual y-axes, chartjunk.

# Utopia

A design system for apps that should feel like a quiet academic instrument — clear prose, honest charts, and chrome that stays out of the way.

Influenced by Edward Tufte’s handout style and Tufte-minded data visualization practice. Calm, literate, never costume-y. Not parchment LARP, not dark academia moodboard, not decorative drop caps.

## Principles

1. **Paper, not pure white.** Light canvas is `#fffff8`. Dark canvas is `#151515`. Never pure `#ffffff` or `#000000`.
2. **Serif for content.** Body, titles, and data labels use a serif stack. Sans is reserved for small UI chrome and axis ticks.
3. **High data-ink ratio.** Thin series, direct labels, no legends by default, no chartjunk.
4. **Margin notes are first-class.** Sidenotes and captions are layout, not afterthought tooltips.
5. **Quiet chrome.** Primary actions are ink fills or underlined text links. No neon CTAs.
6. **Sharp geometry.** Radius 0. Hairline rules only. No heavy boxes or gray panel fills as decoration.
7. **Whitespace over boxes.** One hairline when structure needs it.

## Color

### Surfaces & ink

| Role | Light | Dark |
|------|-------|------|
| Canvas | #fffff8 | #151515 |
| Ink | #111111 | #dddddd |
| Mute | #666666 | #999999 |
| Rule | #cccccc | #444444 |

### Semantic

- Danger / highlight accent: `#e41a1c` (light) / `#fc8d62` (dark) — use sparingly.
- Focus ring: ink or a single quiet blue. Never rainbow chrome.

### Data (Tufte-minded)

- Default series: gray `#666666` / `#999999`.
- One accent for emphasis.
- Categorical maximum 4: steel `#4e79a7`, tangerine `#f28e2b`, coral `#e15759`, sage `#76b7b2`.
- Sequential / diverging as needed. Never rainbow.

## Typography

| Role | Face |
|------|------|
| Body / titles / data labels | `"Source Serif 4", "ET Book", Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif` |
| UI chrome / ticks | `"Gill Sans", "Gill Sans MT", Calibri, system-ui, sans-serif` |
| Code | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |

Body size ~15–16px with generous leading (~1.4–1.5). Titles weight 400. `h2`/`h3` may be italic. Small-caps for “new thought” lead-ins used sparingly.

## Layout & Composition

- Prefer a measure (~55% width for prose) with a margin column for notes and captions.
- Full-bleed figures are intentional exceptions.
- Epigraphs, sidenotes, and figcaptions are system patterns — implement as atoms/blocks.
- Whitespace over boxes.

## Visualization

Utopia charts follow Tufte defaults:

1. No top/right spines.
2. Direct labels > legends.
3. No gridlines by default (or horizontal-only at ≤12% opacity).
4. Range-frame axes when possible.
5. Titles state findings, not axis names.
6. Background `#fffff8` / `#151515`.
7. Serif on chart titles and labels.

## Components

Style for paper, serif body, and sharp corners. Do not borrow Cockpit’s pure-black HUD or Normie’s Neutral chrome.

## Do / Don’t

**Do:** cream paper, serif prose, margin notes, gray-first charts, quiet chrome, light + dark.

**Don’t:** pure white/black canvases, rounded marketing cards, neon accents as brand, decorative serifs/ornaments, pie charts by default, dual y-axes, chartjunk.

Token values live in `tokens/utopia/`. Rules live in `dsds/utopia/`.

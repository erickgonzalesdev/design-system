# Web 1.0

A brutalist design system based on the raw aesthetics of the early World Wide Web (approximately 1994–1999).

Web 1.0 treats HTML as the primary design language. Structure is visible. Styling is minimal or absent. The result is functional, unpolished, and deliberately pre-modern.

## Principles

1. **HTML first.** Layout and hierarchy come from elements (`<table>`, `<hr>`, `<font>`, `<center>`, headings, lists), not from CSS abstractions.
2. **Default everything.** Prefer browser defaults for fonts, link colors, spacing, and form controls. Override only when necessary.
3. **Pure and saturated color.** Backgrounds and text use solid, often primary or secondary colors. No gradients, no subtle grays.
4. **Visible structure.** Tables for layout, horizontal rules for separation, explicit line breaks. No hidden grids or flexbox elegance.
5. **No polish.** No shadows, no border-radius, no transitions, no hover effects beyond default link underlines.
6. **Content density.** Information is packed. Whitespace is incidental, not designed.

## Color

Early web color was unconstrained and often high-contrast or clashing.

### Common palette

| Role              | Hex / Named     | Notes                          |
|-------------------|-----------------|--------------------------------|
| background        | #000000 / #ffffff / #0000ff / #ff0000 | Solid fills only          |
| text              | #000000 / #ffffff / #ffff00         | High contrast preferred   |
| link (unvisited)  | #0000ff         | Classic blue, always underlined |
| link (visited)    | #800080         | Purple                         |
| link (active)     | #ff0000         | Red                            |
| accent / highlight| #ffff00 / #00ff00 / #ff00ff         | Pure primaries and secondaries |

Tiled background images (repeating GIFs or small patterns) are permitted and historically accurate.

## Typography

- Default serif: Times New Roman (or browser serif).
- Default sans: Arial or Helvetica.
- Monospace: Courier New or Courier.
- Decorative: Comic Sans MS is acceptable when the context is intentionally casual or period-accurate.
- Sizes: absolute (`<font size="1">` through `"7">`) or named (`small`, `medium`, `large`). Avoid modern relative units unless required.
- No custom web fonts. No font-feature-settings. No anti-aliasing overrides beyond browser defaults.

## Layout

- **Tables** are the primary layout tool. Nested tables are expected.
- **Center** alignment via `<center>` or `align="center"`.
- **Horizontal rules** (`<hr>`) separate sections. Default or simple `size` / `color` attributes.
- **Line breaks** (`<br>`) for spacing instead of margins.
- Fixed-width pages (e.g. 600–800px) centered in the viewport are authentic.
- No responsive breakpoints. The page is designed for a single desktop width.

## Components and Elements

- **Links:** Always underlined. Blue / purple / red. No button-styled links.
- **Buttons:** Native browser buttons or simple bordered elements. No custom hover states.
- **Forms:** Default input, select, and textarea styling. Labels adjacent or above.
- **Images:** Often used as bullets, separators, or decorative borders. Animated GIFs are period-correct.
- **Lists:** Default disc / decimal markers. No custom list styles.
- **Headings:** Default browser heading sizes and margins.

## Motion and Interaction

- `<blink>` and `<marquee>` are historically accurate and may be used sparingly for emphasis.
- No CSS transitions or animations.
- Hover states limited to default link color change.
- Image maps and simple JavaScript (if any) should feel bolted-on rather than seamless.

## Implementation Notes (Svelte)

- Prefer semantic HTML with minimal or no Tailwind / component library styling.
- If using a component system, strip all visual defaults and reapply only period-accurate rules.
- CSS, when used, should be limited to:
  - Setting background and text colors
  - Forcing underlines on links
  - Table layout helpers
  - Removing modern browser defaults that break the look (e.g. `button { appearance: auto }`)
- Avoid flex, grid, custom properties for theming, and any utility that implies modern polish.
- Background images can be applied via CSS or inline `background` attributes for authenticity.

## Historical References

- Early personal homepages and GeoCities / Angelfire sites
- Corporate sites circa 1996–1998 (table layouts, blue link bars)
- Default Netscape Navigator and Internet Explorer rendering
- Web Design Museum and archive.org snapshots from the late 1990s

Web 1.0 is not a nostalgic skin. It is a functional system that accepts the constraints and visual language of the early web as a deliberate design choice.

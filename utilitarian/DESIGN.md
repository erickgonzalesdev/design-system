# Utilitarian

A crisp, high-contrast design system for Svelte + shadcn-svelte applications.

Utilitarian prioritizes hard edges, maximum legibility, and pixel-sharp rendering. It is derived from classic bright-on-black terminal schemes (pure primaries) and a slightly refined variant, expanded into a full UI system.

## Principles

1. **Hard edges over soft surfaces.** No drop shadows, no glows, no large border radii, no gradients.
2. **Maximum edge contrast.** Pure or near-pure colors on pure black (or pure white in light mode). Luminance difference is maximized.
3. **Integer pixel grid.** All spacing, sizing, and borders land on whole pixels. No fractional values.
4. **Bitmap-like clarity.** Prefer fonts and rendering settings that minimize anti-aliasing softness. Outline fonts are acceptable when anti-aliasing is disabled or minimized.
5. **Functional hierarchy.** Color and weight communicate state and importance. Decoration is minimized.
6. **Immediate feedback.** Transitions are instant or extremely short. No motion blur or soft fades.

## Color Themes

Two base themes are provided. Both use a pure black background and high-contrast accents.

### Pure Primary

Classic bright-on-black. Full-saturation primaries and secondaries.

| Role       | Hex     |
|------------|---------|
| background | #000000 |
| foreground | #ffffff |
| black      | #000000 |
| red        | #ff0000 |
| green      | #00ff00 |
| yellow     | #ffff00 |
| blue       | #0000ff |
| magenta    | #ff00ff |
| cyan       | #00ffff |
| white      | #e5e5e5 |
| bright black   | #7f7f7f |
| bright red     | #ff5555 |
| bright green   | #55ff55 |
| bright yellow  | #ffff55 |
| bright blue    | #5555ff |
| bright magenta | #ff55ff |
| bright cyan    | #55ffff |
| bright white   | #ffffff |

### Primary Refined

Same pure-primary structure, slightly softened so reds and magentas stay recognizably red/magenta without full harshness.

| Role       | Hex     |
|------------|---------|
| background | #000000 |
| foreground | #f8f8f8 |
| black      | #1a1a1a |
| red        | #ff3333 |
| green      | #33ff33 |
| yellow     | #ffff33 |
| blue       | #3333ff |
| magenta    | #ff33ff |
| cyan       | #33ffff |
| white      | #eeeeee |
| bright black   | #666666 |
| bright red     | #ff6666 |
| bright green   | #66ff66 |
| bright yellow  | #ffff66 |
| bright blue    | #6666ff |
| bright magenta | #ff66ff |
| bright cyan    | #66ffff |
| bright white   | #ffffff |

## Typography

- Preferred terminal font: Terminus (bitmap) for maximum crispness.
- Fallback monospaced: Geist Mono or any monospaced face with anti-aliasing disabled.
- UI text: any geometric sans with anti-aliasing minimized or disabled where the toolkit allows.
- Font sizes should land on integer pixels. Avoid fractional sizes that force heavy hinting.

## Surfaces and Borders

- Background: `#000000` (dark) or `#ffffff` (light).
- Borders: solid 1px or 2px in high-contrast colors (`#ffffff`, accent, or `#666666`).
- Border radius: 0px preferred. Maximum 2px if any rounding is required.
- No box-shadow. No text-shadow. No backdrop-filter blur.
- Selection and focus: solid inverse or high-contrast outline (2px).

## Spacing and Layout

- Base unit: 4px or 8px.
- All padding, margin, gap, and size values must be multiples of the base unit.
- No fractional spacing.
- Content should align to a consistent grid.

## Interactive States

- Default: solid fill or transparent with hard border.
- Hover: solid high-contrast fill or border color change. No opacity fade.
- Active / pressed: inverted colors or stronger accent.
- Focus: hard 2px outline in foreground or accent color. No soft ring.
- Disabled: reduced opacity is acceptable only if contrast remains above 4.5:1; otherwise use a desaturated solid color.

## Motion

- Duration: 0ms or ≤ 100ms.
- No easing that produces intermediate soft states.
- Prefer instant state changes.

## Icons and Graphics

- Prefer pixel-aligned icons or icons designed at the exact display size.
- Avoid anti-aliased SVG scaling. Use `shape-rendering: crispEdges` where applicable.
- No soft gradients inside icons.

## Implementation Notes (Svelte + shadcn-svelte)

- Set `--radius: 0` in CSS variables.
- Override Tailwind `borderRadius` to `{ none: '0px', sm: '2px' }`.
- Strip `shadow-*` and large `rounded-*` classes from generated components.
- Replace soft focus rings with `outline` utilities.
- Use the color tables above as CSS custom properties or Tailwind theme extensions.
- For terminal-like views, load Terminus and disable font smoothing where possible (`font-smooth: never` / `-webkit-font-smoothing: none`).

## Historical References

- IBM CGA 16-color palette
- ZX Spectrum and 8-bit demoscene palettes
- Teletext / Ceefax pure-primary systems
- Classic ANSI terminal art and BBS interfaces

Utilitarian treats these as functional precedents rather than nostalgia. The goal is maximum clarity and edge definition in modern web applications.

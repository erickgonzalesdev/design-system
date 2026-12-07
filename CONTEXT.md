# Design System Context

Primary context file for AI and human implementers. This file should be loaded when working on UI in either the Qt or React codebase.

## Core Rules

1. No rounded corners. All geometry is sharp (border-radius: 0).
2. No soft, pastel, or low-saturation colors. Use saturated, high-contrast colors.
3. Sans-serif: Geist. Serif: Instrument Serif (sparingly, for rare emphasis or titles).
4. Prefer visible state, direct manipulation, and high information density over progressive disclosure.
5. The same tokens and visual rules must be expressible in both Qt and React.

## Color Roles (conceptual)

Define roles, not a fixed palette yet. Implementations should map these to concrete values.

- **Background** — near-black or very dark neutral. Primary surface.
- **Surface** — slightly elevated dark neutral for panels, cards, tracks.
- **Border / Divider** — high-contrast neutral or accent for sharp separation.
- **Foreground / Text** — high-contrast light neutral.
- **Accent** — single saturated color (or very limited set) for interactive elements, selection, focus, critical data.
- **Status** — saturated colors for success, warning, error, info. Must remain sharp and readable on dark backgrounds.
- **Data / Graph** — limited saturated palette suitable for overlays, waveforms, timelines, radar-style views.

Avoid gradients unless they carry quantitative information. Prefer solid fills and sharp edges.

## Typography

- **Primary**: Geist (sans-serif). Used for all UI text, labels, data.
- **Secondary**: Instrument Serif. Used only for rare titles, emphasis, or when a serif improves hierarchy without reducing density.
- Scale should support dense interfaces (small sizes remain legible).
- Prefer tabular figures for numerical data, timelines, and meters.

## Spacing & Geometry

- Tight but consistent spacing scale. Favor density over generous padding.
- Sharp alignment. No optical rounding of layout.
- Components should feel instrument-like (cockpit, radar, mission control) rather than consumer app.

## Interaction Surface

Visual design must support:

- Modal keyboard navigation (clear mode indicators, focus rings that are sharp and high-contrast).
- Mouse chording and modifier combinations (visible affordances without relying on hover-only state).
- High density (multiple simultaneous data views, timelines, inspectors).

## Qt Implementation Notes

- Prefer Qt Style Sheets or a custom QStyle for global rules (border-radius: 0 everywhere).
- Use QPalette for core roles; extend with custom properties or a token map for accents and data colors.
- Custom widgets should draw sharp geometry. Avoid QSS border-radius or style hints that introduce rounding.
- Fonts: embed or require Geist and Instrument Serif. Set application-wide default to Geist.
- For dense views (timelines, scopes, inspectors), use custom painting or QGraphicsView with sharp pens and solid fills.

## React Implementation Notes

- CSS custom properties (or a theme object) for all tokens.
- Enforce `border-radius: 0` globally.
- Font stack: Geist as primary, Instrument Serif as secondary.
- Theme provider should expose the same role names as the Qt side so tokens stay aligned.
- For dense interactive views, prefer canvas or SVG with sharp rendering over heavily styled DOM when performance or precision matters.

## Shared Token Shape (recommended)

Both implementations should be able to consume a common token definition (JSON or similar):

```json
{
  "color": {
    "background": "...",
    "surface": "...",
    "border": "...",
    "foreground": "...",
    "accent": "...",
    "status": {
      "success": "...",
      "warning": "...",
      "error": "..."
    }
  },
  "font": {
    "sans": "Geist",
    "serif": "Instrument Serif"
  },
  "radius": 0,
  "spacing": { "...": "..." }
}
```

Concrete values will be filled in as the system matures. Start with dark, high-contrast, saturated accents that evoke instrument panels and radar displays.

## Non-Goals (for now)

- Full component library.
- Light theme.
- Rounded or soft aesthetic.
- Animation that reduces clarity or density.

Update this file as tokens, components, and implementation patterns solidify.

# Normie

A finished UI system for ordinary product apps: settings, dashboards, auth, tables — the default good web app look.

Normie is locked to the **Lyra** preset (boxy / sharp), Neutral oklch surfaces, Geist, radius 0, and Phosphor icons. It borrows type-scale and spacing craft from Geist/Vercel but does not adopt marketing softness.

## Preset (authoritative)

| Field | Value |
|-------|-------|
| Style | Lyra (boxy / sharp) |
| Base / theme / charts | Neutral (oklch) |
| Font | Geist (heading inherits) |
| Radius | 0 (none — force sharp) |
| Icons | Phosphor |
| Menu | Default / Bold |

If a Vercel/Geist marketing pattern conflicts with the table above (soft radius, 100px pills, mesh as UI chrome, brand-blue primary), the preset wins.

## Principles

1. **Ink is the CTA.** Near-black (light) / near-white (dark) primary carries actions. Do not promote link-blue to primary.
2. **Color for meaning only.** Reserve hue for links, success, warning, error, and rare status dots — not for chrome, cards, or charts.
3. **Sharp geometry.** `--radius: 0`. No soft corners, no pills.
4. **4px spacing grid.** Steps of 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64…
5. **Hairline borders.** Crisp 1px dividers. Prefer borders over heavy shadows. Elevation is optional and limited to overlays/modals.
6. **Geist Mono for technical layer only.** Eyebrows, captions, code. Never body paragraphs in mono.

## Color

UI chrome stays on the preset Neutral oklch tokens. Do not replace them with hex marketing colors.

### Light

- Background `oklch(1 0 0)` · Foreground `oklch(0.145 0 0)`
- Card / popover white · Muted / secondary `oklch(0.97 0 0)` · Muted fg `oklch(0.556 0 0)`
- Primary / accent `oklch(0.205 0 0)` · on-primary `oklch(0.985 0 0)`
- Border / input `oklch(0.922 0 0)` · Ring `oklch(0.708 0 0)`
- Destructive `oklch(0.577 0.245 27.325)`
- Charts: gray ladder

### Dark

- Background `oklch(0.145 0 0)` · Foreground `oklch(0.985 0 0)`
- Card / popover `oklch(0.205 0 0)` · Muted / secondary `oklch(0.269 0 0)`
- Primary / accent `oklch(0.922 0 0)` · on-primary `oklch(0.205 0 0)`
- Border `oklch(1 0 0 / 10%)` · Input `oklch(1 0 0 / 15%)` · Ring `oklch(0.556 0 0)`
- Destructive `oklch(0.704 0.191 22.216)`

### Semantic accents (optional, never as primary)

| Role | Hex | Use |
|------|-----|-----|
| Link | #0070f3 | Inline links, form info |
| Link deep | #0761d1 | Pressed / visited |
| Warning | #f5a623 | Caution |
| Error | #ee0000 | Destructive copy |

## Typography

| Role | Face |
|------|------|
| Sans / UI / body / heading | `"Geist", ui-sans-serif, system-ui, sans-serif` |
| Mono / code / technical eyebrow | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace` |

Working weights: **400 / 500 / 600 only**. Display ceiling is 600 (never 700+).

### Display tracking

| Token | Size | Weight | Tracking | Use |
|-------|------|--------|----------|-----|
| display-xl | 48px | 600 | -2.4px | Hero |
| display-lg | 32px | 600 | -1.28px | Section |
| display-md | 24px | 600 | -0.96px | Card cluster |
| display-sm | 20px | 600 | -0.6px | Micro heading |
| body-md | 16px | 400 | 0 | Default body |
| body-sm | 14px | 400 | -0.28px | Secondary / nav |
| caption-mono | 12px | 400 | 0 | Technical eyebrows |
| code | 13px | 400 | 0 | Inline code |

Sentence-case headlines.

## Spacing

| Token | px |
|-------|----|
| xxs | 4 |
| xs | 8 |
| sm | 12 |
| md | 16 |
| lg | 24 |
| xl | 32 |
| 2xl | 40 |
| 3xl | 48 |
| 4xl | 64 |
| 5xl | 96 |
| section | 192 |

## Layout & Components

- Standard app shells: sidebar or top nav, content column, settings forms.
- Lyra density (compact controls).
- Sharp separators; quiet borders.
- Prefer stock variants: `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`.
- Phosphor icons only when needed.

## Do / Don’t

**Do:** stay on Neutral/Lyra/Geist/radius 0/Phosphor; use Geist type scale, 4px spacing, mono eyebrows, meaning-only color.

**Don’t:** soft radius, marketing pills, mesh as chrome, blue primary, Cockpit neons, Utopia cream/serif, Geist Mono as the UI face.

Token values live in `tokens/normie/`. Rules live in `dsds/normie/`.

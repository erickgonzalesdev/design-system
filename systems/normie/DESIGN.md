---
version: alpha
name: Normie
description: Default product UI based on shadcn preset buFzo9A — Lyra (sharp), Neutral, Geist, Phosphor — with a Geist/Vercel craft layer for type, spacing, and semantics. Shipped as shadcn theme + registry + finished Next.js template.
preset: buFzo9A
---

# Normie

Normie is a finished **UI system** for ordinary product apps: settings, dashboards, auth, tables — the “default good web app” look.

## Preset locked (`buFzo9A`)

These fields are **authoritative** and must not drift:

| Field | Value |
| --- | --- |
| Style | **Lyra** (boxy / sharp) |
| Base / theme / charts | **Neutral** (oklch) |
| Font | **Geist** (heading inherits) |
| Radius | **0** (none — force sharp) |
| Icons | **Phosphor** |
| Menu | Default / Bold |

Source: [ui.shadcn.com/create?preset=buFzo9A](https://ui.shadcn.com/create?preset=buFzo9A). Re-apply with `npx shadcn@latest init --preset buFzo9A` (or `apply`) when expanding the registry.

**Conflicts:** if a Vercel/Geist marketing pattern disagrees with the table above (soft radius, 100px pills, mesh as UI chrome, brand-blue primary), **the preset wins**.

## Key characteristics

- Light + dark Neutral oklch surfaces from the preset (UI chrome)
- **Geist** sans for UI; **Geist Mono** for code / technical eyebrows only
- **`--radius: 0`** + Lyra `rounded-none` atoms — no soft corners
- Primary near-black (light) / near-white (dark); accent mirrors primary
- Charts are gray sequential (no hue)
- Geist/Vercel craft for type scale, 4px spacing, and meaning-only color

## Typography

| Role | Face |
| --- | --- |
| Sans / UI / body / heading | `"Geist", ui-sans-serif, system-ui, sans-serif` |
| Mono / code / technical eyebrow | `"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace` |

Working weights **400 / 500 / 600 only** — display ceiling is 600 (never 700+).

### Display tracking (Geist craft)

Negative tracking is part of the voice. Prefer these steps on marketing / page titles inside Normie apps:

| Token | Size | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `display-xl` | 48px | 600 | -2.4px | Hero |
| `display-lg` | 32px | 600 | -1.28px | Section |
| `display-md` | 24px | 600 | -0.96px | Card cluster |
| `display-sm` | 20px | 600 | -0.6px | Micro heading |
| `body-md` | 16px | 400 | 0 | Default body |
| `body-sm` | 14px | 400 | -0.28px | Secondary / nav |
| `caption-mono` | 12px | 400 | 0 | Technical eyebrows |
| `code` | 13px | 400 | 0 | Inline code / terminal |

Sentence-case headlines. Mono for the technical layer only — never body paragraphs in mono.

## Color (shadcn Neutral / buFzo9A)

CSS theme variables use **oklch** from the preset. Do not replace them with hex marketing tokens.

### Light

- Background `oklch(1 0 0)` · Foreground `oklch(0.145 0 0)`
- Card / popover white · Muted / secondary `oklch(0.97 0 0)` · Muted fg `oklch(0.556 0 0)`
- Primary / accent `oklch(0.205 0 0)` · on-primary `oklch(0.985 0 0)`
- Border / input `oklch(0.922 0 0)` · Ring `oklch(0.708 0 0)`
- Destructive `oklch(0.577 0.245 27.325)`
- Charts: gray ladder `0.87` → `0.269`

### Dark

- Background `oklch(0.145 0 0)` · Foreground `oklch(0.985 0 0)`
- Card / popover `oklch(0.205 0 0)` · Muted / secondary `oklch(0.269 0 0)`
- Primary / accent `oklch(0.922 0 0)` · on-primary `oklch(0.205 0 0)`
- Border `oklch(1 0 0 / 10%)` · Input `oklch(1 0 0 / 15%)` · Ring `oklch(0.556 0 0)`
- Destructive `oklch(0.704 0.191 22.216)`

```yaml
preset: buFzo9A
style: lyra
baseColor: neutral
font: geist
radius: 0
iconLibrary: phosphor
```

## Geist / Vercel layer (additive)

Inspired by [Geist](https://vercel.com/geist/introduction) and the packaged reference [`references/vercel-inspired.DESIGN.md`](./references/vercel-inspired.DESIGN.md). This layer **adds craft**, it does **not** restyle the preset.

### Principles (keep)

- **Ink is the CTA** — near-black / near-white primary carries actions; do not promote link-blue to primary.
- **Color for meaning** — reserve hue for links, success, warning, error, and rare status dots — not for chrome, cards, or charts.
- **4px spacing grid** — `--geist-space` = 4px; steps 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64…
- **Hairline borders** — crisp 1px dividers; prefer borders over heavy material shadows in Lyra surfaces.
- **Stacked shadows only when needed** — optional soft multi-layer elevation for overlays/modals; default cards stay flat + border (Lyra).
- **Geist Mono eyebrows** — section labels / technical captions in mono; narrative copy in Geist.

### Semantic accents (optional CSS vars)

Use beside the Neutral theme — never as `--primary` / `--accent`:

| Role | Light hex (Geist-inspired) | Use |
| --- | --- | --- |
| Link | `#0070f3` | Inline links, form “info” |
| Link deep | `#0761d1` | Pressed / visited |
| Success | `#0070f3` or green status | Deploy / success cues |
| Warning | `#f5a623` | Caution |
| Error | `#ee0000` | Destructive copy (theme `--destructive` still drives buttons) |

### Marketing-only (do not bake into UI atoms)

- Develop / Preview / Ship mesh gradient at **hero scale only** — never miniaturize into icons, badges, or chart fills.
- Soft radii (6–8px) and 100px marketing pills live in the Vercel marketing reference — **Normie stays radius 0 / Lyra**.

### Spacing tokens

| Token | px |
| --- | --- |
| `xxs` | 4 |
| `xs` | 8 |
| `sm` | 12 |
| `md` | 16 |
| `lg` | 24 |
| `xl` | 32 |
| `2xl` | 40 |
| `3xl` | 48 |
| `4xl` | 64 |
| `5xl` | 96 |
| `section` | 192 |

Exposed as `--normie-space-*` in globals (Tailwind-friendly) without changing shadcn theme keys.

## Layout & composition

- Standard app shells: sidebar or top nav, content column, settings forms
- Lyra density (compact controls, `text-xs` buttons)
- Sharp separators; quiet borders — elevation optional for overlays only

## Components (shadcn)

Lyra-shaped atoms under `registry/normie/` with Normie Neutral tokens. Prefer stock variants (`default`, `secondary`, `outline`, `ghost`, `destructive`, `link`). Icons from **Phosphor** when adding chrome.

## Do / don’t

**Do:** stay on `buFzo9A` Neutral/Lyra/Geist/radius 0/Phosphor; add Geist type scale, 4px spacing, mono eyebrows, meaning-only color.

**Don’t:** soft radius, marketing pills, mesh as chrome, blue primary, Cockpit neons, Utopia cream/serif, Geist Mono as the UI face.

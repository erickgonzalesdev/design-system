# Lessweb

A minimal design system for Golang + HTMX applications. Follows the aesthetics of "web suckless" UIs: mox, gamja, Miniflux, sourcehut, Lobsters, and werc.

Every element earns its place. Typography and whitespace create hierarchy. The interface frames the work rather than competing with it.

## Principles

1. **Justification.** If an element can be removed without harming the task, remove it.
2. **Typographic dominance.** Hierarchy comes from size, weight, and spacing — not boxes, shadows, or icons.
3. **Material honesty.** No fake depth. No drop shadows, no heavy gradients.
4. **Silent grid.** Alignment creates order. Prefer consistent spacing over borders for grouping.
5. **Content first.** The interface frames the work. Do not compete with the user's content.
6. **Progressive enhancement.** Semantic HTML works without JavaScript. HTMX adds interactivity on top.
7. **Keyboard first.** Focus states are clear. Common actions have shortcuts where appropriate.
8. **Density where useful, space where reading.** Lists and tables can be dense. Long-form content gets a comfortable measure.
9. **Restraint.** Near-monochrome palette. One accent at most, reserved for meaning.
10. **A page is a document.** Running text uses a real underlined link. Chrome stays the text color.
11. **Writing looks like reading.** The write view uses the reading face and measure.
12. **A page's address is its path.** The header is the short tree. A note is a child of the library. No second menu.

## Inspirations

| Source | Idea taken |
|--------|------------|
| mox | Do the task, then stop. Functional, low-maintenance interfaces. |
| gamja | One line of links, then the work. |
| Miniflux | Reading view: measure, title, text. System sans for UI, Georgia for reading. |
| sourcehut | Plain documents. Links look like links. Indexes are titles plus a short byline. |
| Lobsters | Dense story list: title, byline, small tags. |
| werc | A page's address is its path. A directory is the list of what is in it. |

## Color

Light and dark share one structure. The ground is white or `#111`. Text is near-black or near-white. Muted is only for metadata. Accent is the same pair, swapped, and reserved for the primary action.

### Light

| Token | Value |
|-------|-------|
| --bg | #ffffff |
| --bg-subtle | #f8f8f8 |
| --fg | #111111 |
| --fg-muted | #666666 |
| --border | #e5e5e5 |
| --accent | #111111 |
| --accent-fg | #ffffff |
| --link | #0242f2 |
| --link-hover | #0036c4 |
| --selection | #e0e0e0 |

### Dark

| Token | Value |
|-------|-------|
| --bg | #111111 |
| --bg-subtle | #1a1a1a |
| --fg | #eeeeee |
| --fg-muted | #999999 |
| --border | #2a2a2a |
| --accent | #eeeeee |
| --accent-fg | #111111 |
| --link | #9ec1ff |
| --link-hover | #d6e4ff |
| --selection | #333333 |

`color-scheme` follows the tokens. A `theme` cookie sets `data-theme` on `<html>`. With no cookie, the page follows `prefers-color-scheme`.

Links inside writing use the link blue. Chrome stays the text color. A link is a destination; a filled button is an action.

## Typography

No typeface file is shipped.

| Role | Stack |
|------|-------|
| Interface / UI / forms / navigation | `system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif` |
| Reading / notes / write view | `Georgia, "Times New Roman", Times, serif` |
| Tags / code | `ui-monospace, Consolas, monospace` |

Unread titles and the current place use weight 600. Read titles are regular. No negative letter-spacing.

Reading measure: `66ch`. Page column: `46rem`.

## Spacing

Scale: 4, 8, 12, 16, 24, 32, 48, 64 px.

Related things sit closer than unrelated things. Library rows are separated by padding, not rules. Tables keep a hairline because columns need an edge the eye can track.

## Layout

- Header is the short tree of the current path. Current item is marked. No sidebar.
- Library is a dense list: title (the link), then date, length, unread state, and tags.
- Reading view is a document: title, measure, text.
- Write view uses the reading face and measure. A border appears only as a line under the field while focused.
- Tags are monospace, bordered, and not colored by category.

## Interaction

- Server-rendered HTML works without JavaScript.
- HTMX swaps HTML fragments. No JSON for the same data.
- Filter is `GET /?q=`. New notes are `POST /items`. Mark read is `POST /items/{id}/read`.
- Theme is a normal form that sets a cookie and redirects.
- Focus is a 2px ring in the text color, offset so it is not clipped.
- Skip link is the first tab stop.

## What is left out

No CSS framework. No client framework. No icon set. No shadows. No radius above 2px. No brand typeface. No purple/neon/gold accents. No generic SaaS dashboard aesthetics.

## Do / Don’t

**Do:** system sans for UI, Georgia for reading, near-monochrome surfaces, real underlined links, dense lists, comfortable reading measure, progressive enhancement.

**Don’t:** drop shadows, decorative icons, second menus, colored tags, brand fonts, client-side frameworks, heavy animation.

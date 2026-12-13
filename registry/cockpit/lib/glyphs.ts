/**
 * Terminus-safe Unicode glyphs for Cockpit UI icons.
 * Prefer these over Lucide/SVG icon sets. Only use icons when type alone fails.
 * Glyphs verified against TerminusTTF 4.49.3 cmap — do not invent emoji.
 */
export const cockpitGlyphs = {
  check: "✓",
  close: "×",
  cancel: "✗",
  expand: "▼",
  collapse: "▲",
  next: "▶",
  prev: "◀",
  right: "→",
  left: "←",
  up: "↑",
  down: "↓",
  mark: "■",
  bullet: "·",
  menu: "≡",
  warn: "!",
  ellipsis: "…",
  plus: "+",
  minus: "−",
} as const;

export type CockpitGlyphName = keyof typeof cockpitGlyphs;

export function cockpitGlyph(name: CockpitGlyphName): string {
  return cockpitGlyphs[name];
}

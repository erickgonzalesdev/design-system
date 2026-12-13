/**
 * Canonical gallery coverage list. When adding a registry atom or block,
 * append it here and demonstrate it on /gallery in the same change.
 * See AGENTS.md → Gallery completeness.
 */
export const galleryUiAtoms = [
  "alert",
  "avatar",
  "badge",
  "bar-chart",
  "breadcrumb",
  "button",
  "card",
  "chart",
  "checkbox",
  "collapsible",
  "dialog",
  "empty",
  "field",
  "heat-strip",
  "icon",
  "input",
  "kbd",
  "label",
  "line-chart",
  "meter",
  "progress",
  "radio-group",
  "select",
  "separator",
  "skeleton",
  "sparkline",
  "switch",
  "table",
  "tabs",
  "textarea",
  "timeline",
  "toggle",
  "tooltip",
] as const;

export const galleryBlocks = ["demo-strip", "viz-panel"] as const;

export type GalleryUiAtom = (typeof galleryUiAtoms)[number];
export type GalleryBlock = (typeof galleryBlocks)[number];

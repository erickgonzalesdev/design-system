export const colorGroups: {
  title: string;
  entries: readonly (readonly [string, string])[];
}[] = [
  {
    title: "Surfaces",
    entries: [
      ["background", "#000000"],
      ["border", "#3D4650"],
      ["border-strong", "#6B7785"],
    ],
  },
  {
    title: "Ink",
    entries: [
      ["foreground", "#FFFFFF"],
      ["muted", "#A1A1A1"],
    ],
  },
  {
    title: "Signal",
    entries: [
      ["primary", "#FFFFFF"],
      ["destructive", "#FF3B30"],
      ["success", "#68FF21"],
      ["warning", "#FF7121"],
    ],
  },
  {
    title: "Data",
    entries: [
      ["chart-1", "#68FF21"],
      ["chart-2", "#3FD2FB"],
      ["chart-3", "#FFB801"],
      ["chart-4", "#FF3B30"],
      ["chart-5", "#FFFFFF"],
    ],
  },
];

export const galleryNav = [
  { href: "#install", label: "Install" },
  { href: "#tokens", label: "Tokens" },
  { href: "#chrome", label: "Controls" },
  { href: "#viz", label: "Viz" },
  { href: "#surfaces", label: "App" },
  { href: "#rules", label: "Rules" },
] as const;

export const galleryRules = [
  "Backgrounds stay #000000 — no gray fills",
  "Border-radius is always 0",
  "No decorative gradients",
  "Geist sans + Geist Mono; Instrument Serif almost never",
  "Prefer type and whitespace over boxes, icons, and accent markers",
  "Chart marks are squares — never circles",
  "Thick filled marks: dim fill + full outline",
  "White primary CTAs; color reserved for data and status",
  "Interactive atoms use Base UI (coss-aligned) — no pills",
] as const;

export const appSurfaces = [
  {
    title: "Marketing / product",
    href: "/",
    body: "Public landing on HCI chrome.",
  },
  {
    title: "Workspace",
    href: "/workspace",
    body: "Signed-in product home (sample auth available).",
  },
  {
    title: "Console",
    href: "/console",
    body: "Dense ops panel with the same viz atoms.",
  },
] as const;

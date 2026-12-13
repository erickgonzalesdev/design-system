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
    title: "Data · Plasticity",
    entries: [
      ["chart-1 · lime", "#68FF21"],
      ["chart-2 · cyan", "#3FD2FB"],
      ["chart-3 · amber", "#FFB801"],
      ["chart-4 · red", "#FF3B30"],
      ["chart-5 · magenta", "#F365FF"],
      ["data-6 · white", "#FFFFFF"],
    ],
  },
];

export const galleryNav = [
  { href: "#install", label: "Install" },
  { href: "#tokens", label: "Tokens" },
  { href: "#fonts", label: "Fonts" },
  { href: "#chrome", label: "Controls" },
  { href: "#viz", label: "Viz" },
  { href: "#surfaces", label: "App" },
  { href: "#rules", label: "Rules" },
] as const;

export const galleryRules = [
  "Backgrounds stay #000000 — no gray fills",
  "Border-radius is always 0",
  "No decorative gradients",
  "Demo defaults to Iosevka; gallery can switch to Terminus, or Terminus with Iosevka titles",
  "Prefer type and whitespace over boxes, icons, and accent markers",
  "Chart marks are squares — never circles",
  "Thick filled marks: dim fill + full outline",
  "White primary CTAs; Plasticity hues reserved for data and status",
  "Interactive atoms use Base UI (coss-aligned) — no pills",
  "Every new registry atom/block must appear on /gallery",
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

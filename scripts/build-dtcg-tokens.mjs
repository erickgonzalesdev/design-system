#!/usr/bin/env node
/**
 * Emit DTCG 2025.10 token files from the current system values.
 * Values are copied from systems/<id>/tokens.json, DESIGN.md, and globals.css.
 * Re-run after those sources change; do not hand-edit generated JSON.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function hexColor(hex) {
  const raw = hex.replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  const n = Number.parseInt(full, 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const round = (v) => Math.round(v * 10000) / 10000;
  return {
    colorSpace: "srgb",
    components: [round(r), round(g), round(b)],
    hex: `#${full.toLowerCase()}`,
  };
}

function oklchColor(input) {
  const m = String(input)
    .trim()
    .match(/^oklch\(\s*([0-9.]+)\s+([0-9.]+)\s+([0-9.]+)(?:\s*\/\s*([0-9.]+)%?)?\s*\)$/i);
  if (!m) throw new Error(`Bad oklch: ${input}`);
  const alpha = m[4] == null ? 1 : Number(m[4]) > 1 ? Number(m[4]) / 100 : Number(m[4]);
  const value = {
    colorSpace: "oklch",
    components: [Number(m[1]), Number(m[2]), Number(m[3])],
  };
  if (alpha !== 1) value.alpha = Math.round(alpha * 1000) / 1000;
  return value;
}

function color(value) {
  if (typeof value === "string" && value.startsWith("#")) return hexColor(value);
  if (typeof value === "string" && value.startsWith("oklch(")) return oklchColor(value);
  throw new Error(`Unsupported color: ${value}`);
}

function dim(px) {
  return { value: px, unit: "px" };
}

function token(type, value, description, extra = {}) {
  return { $type: type, $value: value, ...(description ? { $description: description } : {}), ...extra };
}

function write(rel, data) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
}

function shadowNone() {
  return token(
    "shadow",
    {
      color: { colorSpace: "srgb", components: [0, 0, 0], alpha: 0, hex: "#000000" },
      offsetX: dim(0),
      offsetY: dim(0),
      blur: dim(0),
      spread: dim(0),
    },
    "No elevation shadow. Depth is type, whitespace, or a hairline.",
  );
}

function typography({ family, size, weight, lineHeight, trackingPx, trackingCss, description }) {
  return token(
    "typography",
    {
      fontFamily: family,
      fontSize: dim(size),
      fontWeight: weight,
      letterSpacing: dim(trackingPx),
      lineHeight,
    },
    description,
    trackingCss
      ? { $extensions: { "org.hci": { letterSpacingCss: trackingCss } } }
      : undefined,
  );
}

// ── Cockpit ──────────────────────────────────────────────────────────

const cockpitPrimitives = {
  $description: "Cockpit primitive values. Semantic tokens alias these.",
  color: {
    $type: "color",
    black: token("color", hexColor("#000000")),
    white: token("color", hexColor("#FFFFFF")),
    bodyInk: token("color", hexColor("#A1A1A1")),
    borderSubtleBase: token("color", hexColor("#2A3139")),
    borderBase: token("color", hexColor("#3D4650")),
    borderStrongBase: token("color", hexColor("#6B7785")),
    accentSoft: token("color", hexColor("#1A1A1A")),
    successBase: token("color", hexColor("#68FF21")),
    warningBase: token("color", hexColor("#FF7121")),
    errorBase: token("color", hexColor("#FF3B30")),
    data1: token("color", hexColor("#68FF21"), "Plasticity lime"),
    data2: token("color", hexColor("#3FD2FB"), "Plasticity cyan"),
    data3: token("color", hexColor("#FFB801"), "Plasticity amber"),
    data4: token("color", hexColor("#FF3B30"), "Instrument red"),
    data5: token("color", hexColor("#F365FF"), "Plasticity magenta"),
    data6: token("color", hexColor("#FFFFFF")),
  },
  typeface: {
    sans: token("fontFamily", ["Terminus", "ui-monospace", "monospace"]),
    mono: token("fontFamily", ["Terminus", "ui-monospace", "monospace"]),
    serif: token("fontFamily", ["Instrument Serif", "ui-serif", "Georgia", "serif"], "Reserved. Not for default UI."),
  },
  fontSize: {
    "2xs": token("dimension", dim(10)),
    xs: token("dimension", dim(11)),
    sm: token("dimension", dim(12)),
    md: token("dimension", dim(13)),
    base: token("dimension", dim(14)),
    lg: token("dimension", dim(16)),
    xl: token("dimension", dim(18)),
    "2xl": token("dimension", dim(20)),
    "3xl": token("dimension", dim(24)),
    "4xl": token("dimension", dim(32)),
  },
  fontWeight: {
    regular: token("fontWeight", 400),
    medium: token("fontWeight", 500),
    semibold: token("fontWeight", 600),
    bold: token("fontWeight", 700),
  },
  lineHeight: {
    tight: token("number", 1.15),
    snug: token("number", 1.25),
    normal: token("number", 1.4),
    data: token("number", 1),
  },
  space: {
    "0": token("dimension", dim(0)),
    "1": token("dimension", dim(2)),
    "2": token("dimension", dim(4)),
    "3": token("dimension", dim(6)),
    "4": token("dimension", dim(8)),
    "5": token("dimension", dim(12)),
    "6": token("dimension", dim(16)),
    "7": token("dimension", dim(20)),
    "8": token("dimension", dim(24)),
    "9": token("dimension", dim(32)),
    "10": token("dimension", dim(40)),
    "11": token("dimension", dim(48)),
    "12": token("dimension", dim(64)),
  },
  size: {
    controlXs: token("dimension", dim(20)),
    controlSm: token("dimension", dim(24)),
    controlMd: token("dimension", dim(28)),
    controlLg: token("dimension", dim(32)),
    iconSm: token("dimension", dim(12)),
    iconMd: token("dimension", dim(16)),
    iconLg: token("dimension", dim(20)),
  },
  borderWidth: {
    hairline: token("dimension", dim(1)),
    thick: token("dimension", dim(2)),
  },
  corner: {
    none: token("dimension", dim(0)),
  },
  opacity: {
    disabled: token("number", 0.4),
    muted: token("number", 0.7),
    hover: token("number", 0.92),
  },
  elevation: {
    none: shadowNone(),
  },
};

const cockpitSemantic = {
  $description: "Cockpit semantic tokens. Aliases resolve into primitives.tokens.json.",
  color: {
    canvas: token("color", "{color.black}", "Page, cards, panels, popovers."),
    ink: token("color", "{color.white}", "Primary text."),
    body: token("color", "{color.bodyInk}", "Secondary copy."),
    mute: token("color", "{color.bodyInk}", "Labels and placeholders."),
    primary: token("color", "{color.white}", "Quiet white CTA."),
    onPrimary: token("color", "{color.black}", "Ink on the primary fill."),
    border: token("color", "{color.borderBase}"),
    borderSubtle: token("color", "{color.borderSubtleBase}"),
    borderStrong: token("color", "{color.borderStrongBase}"),
    focus: token("color", "{color.white}"),
    success: token("color", "{color.successBase}"),
    warning: token("color", "{color.warningBase}"),
    error: token("color", "{color.errorBase}"),
    info: token("color", "{color.bodyInk}"),
    data: {
      "1": token("color", "{color.data1}"),
      "2": token("color", "{color.data2}"),
      "3": token("color", "{color.data3}"),
      "4": token("color", "{color.data4}"),
      "5": token("color", "{color.data5}"),
      "6": token("color", "{color.data6}"),
    },
  },
  font: {
    sans: token("fontFamily", "{typeface.sans}"),
    mono: token("fontFamily", "{typeface.mono}"),
    serif: token("fontFamily", "{typeface.serif}"),
  },
  space: {
    xs: token("dimension", "{space.2}", "4px"),
    sm: token("dimension", "{space.4}", "8px"),
    md: token("dimension", "{space.5}", "12px"),
    lg: token("dimension", "{space.6}", "16px"),
    xl: token("dimension", "{space.8}", "24px"),
  },
  radius: {
    none: token("dimension", "{corner.none}"),
  },
  shadow: {
    none: token("shadow", "{elevation.none}"),
  },
  typography: {
    displayXl: typography({
      family: "{font.sans}",
      size: 32,
      weight: 600,
      lineHeight: 1.15,
      trackingPx: -0.64,
      trackingCss: "-0.02em",
      description: "Rare page titles. Tracking authored as -0.02em.",
    }),
    displayMd: typography({
      family: "{font.sans}",
      size: 24,
      weight: 600,
      lineHeight: 1.15,
      trackingPx: -0.48,
      trackingCss: "-0.02em",
    }),
    displaySm: typography({
      family: "{font.sans}",
      size: 20,
      weight: 600,
      lineHeight: 1.25,
      trackingPx: -0.4,
      trackingCss: "-0.02em",
    }),
    bodyLg: typography({
      family: "{font.sans}",
      size: 16,
      weight: 400,
      lineHeight: 1.4,
      trackingPx: 0,
      trackingCss: "0",
    }),
    bodyMd: typography({
      family: "{font.sans}",
      size: 14,
      weight: 400,
      lineHeight: 1.4,
      trackingPx: 0,
      trackingCss: "0",
    }),
    bodySm: typography({
      family: "{font.sans}",
      size: 12,
      weight: 400,
      lineHeight: 1.25,
      trackingPx: 0.72,
      trackingCss: "0.06em",
    }),
    label: typography({
      family: "{font.sans}",
      size: 11,
      weight: 500,
      lineHeight: 1.25,
      trackingPx: 0.88,
      trackingCss: "0.08em",
    }),
    button: typography({
      family: "{font.sans}",
      size: 12,
      weight: 500,
      lineHeight: 1,
      trackingPx: 0.72,
      trackingCss: "0.06em",
    }),
    code: typography({
      family: "{font.mono}",
      size: 12,
      weight: 400,
      lineHeight: 1,
      trackingPx: 0.72,
      trackingCss: "0.06em",
    }),
  },
};

// Cockpit has no light theme. Dark file restates the semantic color roles.
const cockpitDark = {
  $description: "Cockpit theme overrides. Cockpit ships dark only.",
  color: cockpitSemantic.color,
};

// ── Utopia ───────────────────────────────────────────────────────────

const utopiaPrimitives = {
  $description: "Utopia primitive values.",
  color: {
    $type: "color",
    paper: token("color", hexColor("#fffff8")),
    canvasDark: token("color", hexColor("#151515")),
    inkBase: token("color", hexColor("#111111")),
    inkDark: token("color", hexColor("#dddddd")),
    muteBase: token("color", hexColor("#666666")),
    muteDark: token("color", hexColor("#999999")),
    rule: token("color", hexColor("#cccccc")),
    ruleSubtle: token("color", hexColor("#eeeeee")),
    ruleStrong: token("color", hexColor("#999999")),
    ruleDark: token("color", hexColor("#444444")),
    highlightBase: token("color", hexColor("#e41a1c")),
    highlightDark: token("color", hexColor("#fc8d62")),
    dataDefault: token("color", hexColor("#666666")),
    data1: token("color", hexColor("#4e79a7")),
    data2: token("color", hexColor("#f28e2b")),
    data3: token("color", hexColor("#e41a1c")),
    data3b: token("color", hexColor("#e15759"), "Categorical coral from DESIGN.md."),
    data4: token("color", hexColor("#76b7b2")),
  },
  typeface: {
    serif: token("fontFamily", [
      "Source Serif 4",
      "ET Book",
      "Palatino",
      "Palatino Linotype",
      "Book Antiqua",
      "Georgia",
      "serif",
    ]),
    sans: token("fontFamily", ["Gill Sans", "Gill Sans MT", "Calibri", "system-ui", "sans-serif"]),
    mono: token("fontFamily", ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"]),
  },
  fontSize: {
    body: token("dimension", dim(15), "Template body size."),
    sm: token("dimension", dim(14)),
  },
  fontWeight: {
    regular: token("fontWeight", 400),
  },
  lineHeight: {
    body: token("number", 1.45),
    tight: token("number", 1.15),
  },
  spaceScale: {
    xs: token("dimension", dim(4)),
    sm: token("dimension", dim(8)),
    md: token("dimension", dim(16)),
    lg: token("dimension", dim(24)),
    xl: token("dimension", dim(32)),
    "2xl": token("dimension", dim(48)),
  },
  corner: { none: token("dimension", dim(0)) },
  borderWidth: { hairline: token("dimension", dim(1)) },
  elevation: { none: shadowNone() },
};

const utopiaSemantic = {
  $description: "Utopia semantic tokens for the light paper theme.",
  color: {
    canvas: token("color", "{color.paper}"),
    ink: token("color", "{color.inkBase}"),
    mute: token("color", "{color.muteBase}"),
    primary: token("color", "{color.inkBase}"),
    onPrimary: token("color", "{color.paper}"),
    border: token("color", "{color.rule}"),
    borderSubtle: token("color", "{color.ruleSubtle}"),
    borderStrong: token("color", "{color.ruleStrong}"),
    focus: token("color", "{color.inkBase}"),
    highlight: token("color", "{color.highlightBase}"),
    error: token("color", "{color.highlightBase}"),
    data: {
      default: token("color", "{color.dataDefault}"),
      "1": token("color", "{color.data1}"),
      "2": token("color", "{color.data2}"),
      "3": token("color", "{color.data3}"),
      "4": token("color", "{color.data4}"),
    },
  },
  font: {
    serif: token("fontFamily", "{typeface.serif}"),
    sans: token("fontFamily", "{typeface.sans}"),
    mono: token("fontFamily", "{typeface.mono}"),
  },
  space: {
    xs: token("dimension", "{spaceScale.xs}"),
    sm: token("dimension", "{spaceScale.sm}"),
    md: token("dimension", "{spaceScale.md}"),
    lg: token("dimension", "{spaceScale.lg}"),
    xl: token("dimension", "{spaceScale.xl}"),
  },
  radius: { none: token("dimension", "{corner.none}") },
  shadow: { none: token("shadow", "{elevation.none}") },
  typography: {
    body: typography({
      family: "{font.serif}",
      size: 15,
      weight: 400,
      lineHeight: 1.45,
      trackingPx: 0,
    }),
    title: typography({
      family: "{font.serif}",
      size: 32,
      weight: 400,
      lineHeight: 1.15,
      trackingPx: 0,
    }),
    chrome: typography({
      family: "{font.sans}",
      size: 12,
      weight: 400,
      lineHeight: 1.25,
      trackingPx: 0.3,
      trackingCss: "0.025em",
      description: "Small UI chrome. Tailwind tracking-wide.",
    }),
  },
};

const utopiaLight = {
  $description: "Utopia light theme. Same roles as semantic tokens.",
  color: utopiaSemantic.color,
};

const utopiaDark = {
  $description: "Utopia dark theme overrides from registry/utopia/globals.css.",
  color: {
    canvas: token("color", "{color.canvasDark}"),
    ink: token("color", "{color.inkDark}"),
    mute: token("color", "{color.muteDark}"),
    primary: token("color", "{color.inkDark}"),
    onPrimary: token("color", "{color.canvasDark}"),
    border: token("color", "{color.ruleDark}"),
    borderSubtle: token("color", "{color.ruleDark}"),
    borderStrong: token("color", "{color.ruleDark}"),
    focus: token("color", "{color.inkDark}"),
    highlight: token("color", "{color.highlightDark}"),
    error: token("color", "{color.highlightDark}"),
    data: {
      default: token("color", hexColor("#999999")),
      "1": token("color", "{color.data1}"),
      "2": token("color", "{color.data2}"),
      "3": token("color", "{color.highlightDark}"),
      "4": token("color", "{color.data4}"),
    },
  },
};

// ── Normie ───────────────────────────────────────────────────────────

const normiePrimitives = {
  $description: "Normie primitives. Neutral oklch from preset buFzo9A; Geist craft is additive.",
  color: {
    $type: "color",
    white: token("color", oklchColor("oklch(1 0 0)")),
    inkBase: token("color", oklchColor("oklch(0.145 0 0)")),
    inkSoft: token("color", oklchColor("oklch(0.205 0 0)")),
    muteBase: token("color", oklchColor("oklch(0.556 0 0)")),
    ring: token("color", oklchColor("oklch(0.708 0 0)")),
    borderBase: token("color", oklchColor("oklch(0.922 0 0)")),
    muted: token("color", oklchColor("oklch(0.97 0 0)")),
    inverse: token("color", oklchColor("oklch(0.985 0 0)")),
    destructiveBase: token("color", oklchColor("oklch(0.577 0.245 27.325)")),
    chart1: token("color", oklchColor("oklch(0.87 0 0)")),
    chart2: token("color", oklchColor("oklch(0.556 0 0)")),
    chart3: token("color", oklchColor("oklch(0.439 0 0)")),
    chart4: token("color", oklchColor("oklch(0.371 0 0)")),
    chart5: token("color", oklchColor("oklch(0.269 0 0)")),
    darkCanvas: token("color", oklchColor("oklch(0.145 0 0)")),
    darkCard: token("color", oklchColor("oklch(0.205 0 0)")),
    darkMuted: token("color", oklchColor("oklch(0.269 0 0)")),
    darkPrimary: token("color", oklchColor("oklch(0.922 0 0)")),
    darkDestructive: token("color", oklchColor("oklch(0.704 0.191 22.216)")),
    darkBorder: token("color", oklchColor("oklch(1 0 0 / 10%)")),
    darkInput: token("color", oklchColor("oklch(1 0 0 / 15%)")),
    linkBase: token("color", hexColor("#0070f3")),
    linkDeepBase: token("color", hexColor("#0761d1")),
    linkSoft: token("color", hexColor("#d3e5ff")),
    warningBase: token("color", hexColor("#f5a623")),
    errorBase: token("color", hexColor("#ee0000")),
  },
  typeface: {
    sans: token("fontFamily", ["Geist", "ui-sans-serif", "system-ui", "sans-serif"]),
    mono: token("fontFamily", ["Geist Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"]),
    serif: token("fontFamily", ["ui-serif", "Georgia", "serif"]),
  },
  fontWeight: {
    regular: token("fontWeight", 400),
    medium: token("fontWeight", 500),
    semibold: token("fontWeight", 600),
  },
  spaceScale: {
    xxs: token("dimension", dim(4)),
    xs: token("dimension", dim(8)),
    sm: token("dimension", dim(12)),
    md: token("dimension", dim(16)),
    lg: token("dimension", dim(24)),
    xl: token("dimension", dim(32)),
    "2xl": token("dimension", dim(40)),
    "3xl": token("dimension", dim(48)),
    "4xl": token("dimension", dim(64)),
    "5xl": token("dimension", dim(96)),
    section: token("dimension", dim(192)),
  },
  corner: { none: token("dimension", dim(0)) },
  elevation: { none: shadowNone() },
};

const normieSemantic = {
  $description: "Normie semantic tokens for the light theme.",
  color: {
    canvas: token("color", "{color.white}"),
    ink: token("color", "{color.inkBase}"),
    mute: token("color", "{color.muteBase}"),
    primary: token("color", "{color.inkSoft}"),
    onPrimary: token("color", "{color.inverse}"),
    border: token("color", "{color.borderBase}"),
    focus: token("color", "{color.ring}"),
    destructive: token("color", "{color.destructiveBase}"),
    link: token("color", "{color.linkBase}", "Meaning color. Never primary chrome."),
    linkDeep: token("color", "{color.linkDeepBase}"),
    warning: token("color", "{color.warningBase}"),
    error: token("color", "{color.errorBase}"),
    data: {
      "1": token("color", "{color.chart1}"),
      "2": token("color", "{color.chart2}"),
      "3": token("color", "{color.chart3}"),
      "4": token("color", "{color.chart4}"),
      "5": token("color", "{color.chart5}"),
    },
  },
  font: {
    sans: token("fontFamily", "{typeface.sans}"),
    mono: token("fontFamily", "{typeface.mono}"),
  },
  space: {
    xs: token("dimension", "{spaceScale.xs}"),
    sm: token("dimension", "{spaceScale.sm}"),
    md: token("dimension", "{spaceScale.md}"),
    lg: token("dimension", "{spaceScale.lg}"),
    xl: token("dimension", "{spaceScale.xl}"),
  },
  radius: { none: token("dimension", "{corner.none}") },
  shadow: { none: token("shadow", "{elevation.none}") },
  typography: {
    displayXl: typography({ family: "{font.sans}", size: 48, weight: 600, lineHeight: 1, trackingPx: -2.4 }),
    displayLg: typography({ family: "{font.sans}", size: 32, weight: 600, lineHeight: 1.25, trackingPx: -1.28 }),
    displayMd: typography({ family: "{font.sans}", size: 24, weight: 600, lineHeight: 1.333, trackingPx: -0.96 }),
    displaySm: typography({ family: "{font.sans}", size: 20, weight: 600, lineHeight: 1.4, trackingPx: -0.6 }),
    bodyMd: typography({ family: "{font.sans}", size: 16, weight: 400, lineHeight: 1.5, trackingPx: 0 }),
    bodySm: typography({ family: "{font.sans}", size: 14, weight: 400, lineHeight: 1.43, trackingPx: -0.28 }),
    captionMono: typography({ family: "{font.mono}", size: 12, weight: 400, lineHeight: 1.33, trackingPx: 0 }),
    code: typography({ family: "{font.mono}", size: 13, weight: 400, lineHeight: 1.4, trackingPx: 0 }),
  },
};

const normieLight = {
  $description: "Normie light theme.",
  color: normieSemantic.color,
};

const normieDark = {
  $description: "Normie dark theme from registry/normie/globals.css.",
  color: {
    canvas: token("color", "{color.darkCanvas}"),
    ink: token("color", "{color.inverse}"),
    mute: token("color", "{color.ring}"),
    primary: token("color", "{color.darkPrimary}"),
    onPrimary: token("color", "{color.inkSoft}"),
    border: token("color", "{color.darkBorder}"),
    focus: token("color", "{color.mute}"),
    destructive: token("color", "{color.darkDestructive}"),
    link: token("color", "{color.linkBase}"),
    linkDeep: token("color", "{color.linkDeepBase}"),
    warning: token("color", "{color.warningBase}"),
    error: token("color", "{color.errorBase}"),
    data: normieSemantic.color.data,
  },
};

write("tokens/cockpit/primitives.tokens.json", cockpitPrimitives);
write("tokens/cockpit/semantic.tokens.json", cockpitSemantic);
write("tokens/cockpit/themes/dark.tokens.json", cockpitDark);

write("tokens/utopia/primitives.tokens.json", utopiaPrimitives);
write("tokens/utopia/semantic.tokens.json", utopiaSemantic);
write("tokens/utopia/themes/light.tokens.json", utopiaLight);
write("tokens/utopia/themes/dark.tokens.json", utopiaDark);

write("tokens/normie/primitives.tokens.json", normiePrimitives);
write("tokens/normie/semantic.tokens.json", normieSemantic);
write("tokens/normie/themes/light.tokens.json", normieLight);
write("tokens/normie/themes/dark.tokens.json", normieDark);

write("tokens/catalog.json", {
  format: "DTCG 2025.10",
  systems: [
    { id: "cockpit", defaultTheme: "dark", themes: ["dark"] },
    { id: "utopia", defaultTheme: "light", themes: ["light", "dark"] },
    { id: "normie", defaultTheme: "light", themes: ["light", "dark"] },
  ],
});

console.log("Wrote DTCG tokens for cockpit, utopia, and normie.");

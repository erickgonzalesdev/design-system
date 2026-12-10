#!/usr/bin/env node
/**
 * Generate CSS / TS / Qt / Rails / Svelte artifacts from tokens/hci.tokens.json.
 * Single source of truth: edit the JSON, then run `node scripts/generate-tokens.mjs`.
 */
import { copyFileSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(
  readFileSync(join(root, "tokens/hci.tokens.json"), "utf8"),
);

function flatten(obj, prefix = []) {
  const out = [];
  for (const [key, value] of Object.entries(obj)) {
    const path = [...prefix, key];
    if (value && typeof value === "object" && !Array.isArray(value)) {
      out.push(...flatten(value, path));
    } else {
      out.push([path, String(value)]);
    }
  }
  return out;
}

const skipRoots = new Set(["$schema", "name", "version", "meta"]);
const groups = Object.fromEntries(
  Object.entries(tokens).filter(([k]) => !skipRoots.has(k)),
);

const flat = flatten(groups);

function cssVarName(path) {
  return `--hci-${path.join("-")}`;
}

const cssLines = [
  "/* GENERATED FILE — do not edit by hand. Source: tokens/hci.tokens.json */",
  "/* Run: node scripts/generate-tokens.mjs */",
  "",
  ":root {",
  `  /* ${tokens.meta.description} */`,
  `  --hci-radius: ${tokens.meta.radius};`,
];

for (const [path, value] of flat) {
  cssLines.push(`  ${cssVarName(path)}: ${value};`);
}

cssLines.push(
  "",
  "  /* Convenience aliases */",
  "  --hci-bg: var(--hci-color-background-base);",
  "  --hci-fg: var(--hci-color-foreground-primary);",
  "  --hci-accent: var(--hci-color-accent-default);",
  "  --hci-border: var(--hci-color-border-default);",
  "  --hci-font: var(--hci-font-sans);",
  "}",
  "",
  "*,",
  "*::before,",
  "*::after {",
  "  border-radius: var(--hci-radius-none) !important;",
  "  box-sizing: border-box;",
  "}",
  "",
  "html,",
  "body {",
  "  margin: 0;",
  "  background: var(--hci-bg);",
  "  color: var(--hci-fg);",
  "  font-family: var(--hci-font-sans);",
  "  font-size: var(--hci-fontSize-base);",
  "  line-height: var(--hci-lineHeight-normal);",
  "  -webkit-font-smoothing: antialiased;",
  "  text-rendering: optimizeLegibility;",
  "}",
  "",
  "button,",
  "input,",
  "select,",
  "textarea {",
  "  font: inherit;",
  "  color: inherit;",
  "  border-radius: 0;",
  "}",
  "",
  ":focus-visible {",
  "  outline: var(--hci-borderWidth-thick) solid var(--hci-color-border-focus);",
  "  outline-offset: 1px;",
  "}",
  "",
);

const cssOut = join(root, "packages/css/hci-tokens.css");
mkdirSync(dirname(cssOut), { recursive: true });
writeFileSync(cssOut, cssLines.join("\n"));

const tsLines = [
  "/* GENERATED FILE — do not edit by hand. Source: tokens/hci.tokens.json */",
  "/* Run: node scripts/generate-tokens.mjs */",
  "",
  "export const hciTokens = " + JSON.stringify(tokens, null, 2) + " as const;",
  "",
  "export type HciTokens = typeof hciTokens;",
  "",
  "/** Flat CSS custom-property map for runtime use. */",
  "export const hciCssVars: Record<string, string> = {",
];

for (const [path, value] of flat) {
  tsLines.push(`  "${cssVarName(path)}": ${JSON.stringify(value)},`);
}
tsLines.push("};", "");

const tsOut = join(root, "packages/react/src/tokens.generated.ts");
mkdirSync(dirname(tsOut), { recursive: true });
writeFileSync(tsOut, tsLines.join("\n"));

const svelteTsOut = join(root, "packages/svelte/src/lib/tokens.generated.ts");
mkdirSync(dirname(svelteTsOut), { recursive: true });
writeFileSync(svelteTsOut, tsLines.join("\n"));

const componentsCss = join(root, "packages/css/hci-components.css");
for (const dir of [
  join(root, "packages/rails/vendor/assets/stylesheets/hci"),
  join(root, "packages/rails/app/assets/stylesheets/hci"),
  join(root, "packages/laravel/resources/css"),
  join(root, "packages/go/static"),
  join(root, "packages/rust/static"),
]) {
  mkdirSync(dir, { recursive: true });
  copyFileSync(cssOut, join(dir, "tokens.css"));
  copyFileSync(componentsCss, join(dir, "components.css"));
}

const qss = [
  "/* GENERATED FILE — do not edit by hand. Source: tokens/hci.tokens.json */",
  "/* Run: node scripts/generate-tokens.mjs */",
  "/* Apply via QApplication::setStyleSheet or QWidget::setStyleSheet. */",
  "",
  `/* ${tokens.meta.description} */`,
  "",
  "* {",
  "  border-radius: 0px;",
  "}",
  "",
  "QWidget {",
  `  background-color: ${tokens.color.background.base};`,
  `  color: ${tokens.color.foreground.primary};`,
  `  font-family: "Geist";`,
  `  font-size: ${tokens.fontSize.base};`,
  "  selection-background-color: " + tokens.color.accent.default + ";",
  "  selection-color: " + tokens.color.accent.on + ";",
  "}",
  "",
  "QMainWindow, QDialog, QFrame#hciPanel {",
  `  background-color: ${tokens.color.background.base};`,
  "}",
  "",
  "QFrame#hciSurface, QGroupBox, QToolBar, QStatusBar, QMenuBar, QDockWidget {",
  `  background-color: ${tokens.color.surface["1"]};`,
  `  border: 1px solid ${tokens.color.border.default};`,
  "  border-radius: 0px;",
  "}",
  "",
  "QPushButton {",
  `  background-color: ${tokens.color.surface["2"]};`,
  `  color: ${tokens.color.foreground.primary};`,
  `  border: 1px solid ${tokens.color.border.default};`,
  "  border-radius: 0px;",
  `  padding: ${tokens.spacing["2"]} ${tokens.spacing["5"]};`,
  `  min-height: ${tokens.size["control-md"]};`,
  "}",
  "",
  "QPushButton:hover {",
  `  background-color: ${tokens.color.surface["3"]};`,
  `  border-color: ${tokens.color.border.strong};`,
  "}",
  "",
  "QPushButton:focus {",
  `  border: 2px solid ${tokens.color.border.focus};`,
  "}",
  "",
  "QPushButton#hciAccent, QPushButton[hciRole=\"accent\"] {",
  `  background-color: ${tokens.color.accent.default};`,
  `  color: ${tokens.color.accent.on};`,
  `  border: 1px solid ${tokens.color.accent.default};`,
  "  font-weight: 600;",
  "}",
  "",
  "QPushButton#hciAccent:hover, QPushButton[hciRole=\"accent\"]:hover {",
  `  background-color: ${tokens.color.accent.strong};`,
  `  border-color: ${tokens.color.accent.strong};`,
  "}",
  "",
  "QLineEdit, QPlainTextEdit, QTextEdit, QSpinBox, QDoubleSpinBox, QComboBox {",
  `  background-color: ${tokens.color.surface["0"]};`,
  `  color: ${tokens.color.foreground.primary};`,
  `  border: 1px solid ${tokens.color.border.default};`,
  "  border-radius: 0px;",
  `  padding: ${tokens.spacing["2"]} ${tokens.spacing["4"]};`,
  `  selection-background-color: ${tokens.color.accent.default};`,
  `  selection-color: ${tokens.color.accent.on};`,
  "}",
  "",
  "QLineEdit:focus, QPlainTextEdit:focus, QTextEdit:focus, QComboBox:focus {",
  `  border: 2px solid ${tokens.color.border.focus};`,
  "}",
  "",
  "QLabel[hciRole=\"muted\"] {",
  `  color: ${tokens.color.foreground.muted};`,
  "}",
  "",
  "QLabel[hciRole=\"label\"] {",
  `  color: ${tokens.color.foreground.secondary};`,
  `  font-size: ${tokens.fontSize.xs};`,
  "  letter-spacing: 0.08em;",
  "  text-transform: uppercase;",
  "}",
  "",
  "QMenu {",
  `  background-color: ${tokens.color.surface["1"]};`,
  `  border: 1px solid ${tokens.color.border.default};`,
  "}",
  "",
  "QMenu::item:selected {",
  `  background-color: ${tokens.color.accent.soft};`,
  `  color: ${tokens.color.accent.default};`,
  "}",
  "",
  "QScrollBar:vertical, QScrollBar:horizontal {",
  `  background: ${tokens.color.surface["0"]};`,
  "  border: none;",
  "  width: 10px;",
  "  height: 10px;",
  "}",
  "",
  "QScrollBar::handle:vertical, QScrollBar::handle:horizontal {",
  `  background: ${tokens.color.border.default};`,
  "  border-radius: 0px;",
  "  min-height: 24px;",
  "  min-width: 24px;",
  "}",
  "",
  "QScrollBar::handle:vertical:hover, QScrollBar::handle:horizontal:hover {",
  `  background: ${tokens.color.border.strong};`,
  "}",
  "",
  "QHeaderView::section {",
  `  background-color: ${tokens.color.surface["2"]};`,
  `  color: ${tokens.color.foreground.secondary};`,
  `  border: 1px solid ${tokens.color.border.subtle};`,
  `  padding: ${tokens.spacing["2"]} ${tokens.spacing["4"]};`,
  "}",
  "",
  "QTableView, QTreeView, QListView {",
  `  background-color: ${tokens.color.surface["0"]};`,
  `  alternate-background-color: ${tokens.color.surface["1"]};`,
  `  gridline-color: ${tokens.color.border.subtle};`,
  `  border: 1px solid ${tokens.color.border.default};`,
  "}",
  "",
  "QTableView::item:selected, QTreeView::item:selected, QListView::item:selected {",
  `  background-color: ${tokens.color.accent.soft};`,
  `  color: ${tokens.color.accent.default};`,
  "}",
  "",
  "QStatusBar {",
  `  background-color: ${tokens.color.surface["1"]};`,
  `  color: ${tokens.color.foreground.secondary};`,
  `  border-top: 1px solid ${tokens.color.border.default};`,
  `  font-size: ${tokens.fontSize.xs};`,
  "}",
  "",
  "QToolTip {",
  `  background-color: ${tokens.color.surface["3"]};`,
  `  color: ${tokens.color.foreground.primary};`,
  `  border: 1px solid ${tokens.color.border.strong};`,
  "  border-radius: 0px;",
  `  padding: ${tokens.spacing["2"]} ${tokens.spacing["4"]};`,
  "}",
  "",
];

const qssOut = join(root, "qt/hci.qss");
mkdirSync(dirname(qssOut), { recursive: true });
writeFileSync(qssOut, qss.join("\n"));

const palette = {
  name: tokens.name,
  version: tokens.version,
  qPaletteRoles: {
    Window: tokens.color.background.base,
    WindowText: tokens.color.foreground.primary,
    Base: tokens.color.surface["0"],
    AlternateBase: tokens.color.surface["1"],
    Text: tokens.color.foreground.primary,
    Button: tokens.color.surface["2"],
    ButtonText: tokens.color.foreground.primary,
    BrightText: tokens.color.foreground.primary,
    Highlight: tokens.color.accent.default,
    HighlightedText: tokens.color.accent.on,
    Link: tokens.color.status.info,
    LinkVisited: tokens.color.data["5"],
    ToolTipBase: tokens.color.surface["3"],
    ToolTipText: tokens.color.foreground.primary,
    PlaceholderText: tokens.color.foreground.muted,
    Light: tokens.color.surface["3"],
    Midlight: tokens.color.surface["2"],
    Dark: tokens.color.background.base,
    Mid: tokens.color.border.default,
    Shadow: "#000000",
  },
  custom: {
    accent: tokens.color.accent,
    status: tokens.color.status,
    data: tokens.color.data,
    border: tokens.color.border,
    surface: tokens.color.surface,
  },
  fonts: {
    application: "Geist",
    mono: "Geist Mono",
    serif: "Instrument Serif",
  },
  notes:
    "Map qPaletteRoles onto QPalette::ColorRole in C++. Load qt/hci.qss for widget chrome. Keep border-radius at 0.",
};

writeFileSync(
  join(root, "qt/hci.palette.json"),
  JSON.stringify(palette, null, 2) + "\n",
);

console.log("Generated:");
console.log(" - packages/css/hci-tokens.css");
console.log(" - packages/react/src/tokens.generated.ts");
console.log(" - packages/svelte/src/lib/tokens.generated.ts");
console.log(" - packages/rails/vendor/assets/stylesheets/hci/{tokens,components}.css");
console.log(" - packages/laravel/resources/css/{tokens,components}.css");
console.log(" - packages/go/static/{tokens,components}.css");
console.log(" - packages/rust/static/{tokens,components}.css");
console.log(" - qt/hci.qss");
console.log(" - qt/hci.palette.json");

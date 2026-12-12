#!/usr/bin/env node
/**
 * Append first-wave coss-parity HCI components to registry.json
 * and sync registry/default/ui → templates/hci-web/src/components/ui.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const registryPath = join(root, "registry.json");
const registry = JSON.parse(readFileSync(registryPath, "utf8"));

const baseUi = ["@base-ui/react"];
const utilsDeps = ["clsx", "tailwind-merge"];
const cvaDeps = ["class-variance-authority", ...utilsDeps];

const ui = [
  ["textarea", "Textarea", "Multi-line mono input.", utilsDeps, ["utils"]],
  ["checkbox", "Checkbox", "Sharp Base UI checkbox.", [...utilsDeps, ...baseUi], ["utils"]],
  ["switch", "Switch", "Sharp (non-pill) Base UI switch.", [...utilsDeps, ...baseUi], ["utils"]],
  ["radio-group", "Radio Group", "Mutually exclusive Base UI radios.", [...utilsDeps, ...baseUi], ["utils"]],
  ["select", "Select", "Native select with HCI chrome.", utilsDeps, ["utils"]],
  ["field", "Field", "Label / description / error field wrapper.", utilsDeps, ["utils"]],
  ["alert", "Alert", "Status callout with sharp edges.", cvaDeps, ["utils"]],
  ["skeleton", "Skeleton", "Hairline loading placeholder.", utilsDeps, ["utils"]],
  ["empty", "Empty", "Empty-state composition.", utilsDeps, ["utils"]],
  ["kbd", "Kbd", "Keyboard key chrome.", utilsDeps, ["utils"]],
  ["avatar", "Avatar", "User / entity square avatar.", utilsDeps, ["utils"]],
  ["breadcrumb", "Breadcrumb", "Path hierarchy links.", utilsDeps, ["utils"]],
  ["table", "Table", "Dense mono data table.", utilsDeps, ["utils"]],
  ["tabs", "Tabs", "Underline Base UI tabs.", [...utilsDeps, ...baseUi], ["utils"]],
  ["toggle", "Toggle", "Pressed-state toggle control.", [...cvaDeps, ...baseUi], ["utils"]],
  ["progress", "Progress", "Value-band progress (no empty track).", [...utilsDeps, ...baseUi], ["utils"]],
  ["dialog", "Dialog", "Modal dialog on Base UI.", [...utilsDeps, ...baseUi], ["utils"]],
  ["tooltip", "Tooltip", "Hover / focus tooltip.", [...utilsDeps, ...baseUi], ["utils"]],
  ["collapsible", "Collapsible", "Expand / collapse panel.", [...utilsDeps, ...baseUi], ["utils"]],
];

const particles = [
  ["p-alert-1", "Alert particle", ["alert"]],
  ["p-tabs-1", "Tabs particle", ["tabs"]],
  ["p-table-1", "Table particle", ["table"]],
];

const existing = new Set(registry.items.map((i) => i.name));

for (const [name, title, description, dependencies, registryDependencies] of ui) {
  if (existing.has(name)) continue;
  registry.items.push({
    name,
    type: "registry:ui",
    title,
    description,
    dependencies,
    registryDependencies,
    files: [{ path: `registry/default/ui/${name}.tsx`, type: "registry:ui" }],
  });
}

for (const [name, title, registryDependencies] of particles) {
  if (existing.has(name)) continue;
  registry.items.push({
    name,
    type: "registry:block",
    title,
    description: `${title}.`,
    registryDependencies,
    files: [{ path: `registry/default/particles/${name}.tsx`, type: "registry:block" }],
  });
}

writeFileSync(registryPath, JSON.stringify(registry, null, 2) + "\n");
console.log(`registry.json now has ${registry.items.length} items`);

const uiDir = join(root, "registry/default/ui");
const destDir = join(root, "templates/hci-web/src/components/ui");
for (const file of readdirSync(uiDir)) {
  if (!file.endsWith(".tsx")) continue;
  const src = join(uiDir, file);
  let content = readFileSync(src, "utf8");
  content = content
    .replaceAll("@/registry/default/lib/utils", "@/lib/utils")
    .replaceAll("@/registry/default/ui/", "@/components/ui/");
  writeFileSync(join(destDir, file), content);
  console.log(`synced ${file}`);
}

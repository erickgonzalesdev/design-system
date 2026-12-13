#!/usr/bin/env node
/**
 * Fail if registry UI atoms / blocks are missing from the gallery inventory.
 * Keeps /gallery coverage honest as the system grows.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const uiDir = join(root, "registry/cockpit/ui");
const blocksDir = join(root, "registry/cockpit/blocks");
const inventoryPath = join(
  root,
  "templates/cockpit-web/src/app/(site)/gallery/_components/gallery-inventory.ts",
);

function stemNames(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".tsx"))
    .map((f) => f.replace(/\.tsx$/, ""))
    .sort();
}

function parseInventory(source) {
  const atoms = [...source.matchAll(/"([a-z0-9-]+)"/g)]
    .map((m) => m[1])
    .filter((name, i, arr) => arr.indexOf(name) === i);
  return new Set(atoms);
}

const ui = stemNames(uiDir);
const blocks = stemNames(blocksDir);
const inventory = parseInventory(readFileSync(inventoryPath, "utf8"));

const missing = [...ui, ...blocks].filter((name) => !inventory.has(name));
const extra = [...inventory].filter(
  (name) => !ui.includes(name) && !blocks.includes(name),
);

if (missing.length || extra.length) {
  if (missing.length) {
    console.error(
      "Gallery inventory missing registry items:\n  - " + missing.join("\n  - "),
    );
  }
  if (extra.length) {
    console.error(
      "Gallery inventory has unknown items:\n  - " + extra.join("\n  - "),
    );
  }
  process.exit(1);
}

console.log(
  `Gallery inventory OK · ${ui.length} atoms · ${blocks.length} blocks`,
);

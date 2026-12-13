#!/usr/bin/env node
/**
 * Sync registry UI atoms (+ viz-panel, globals) into templates/cockpit-web.
 * Rewrites @/registry/cockpit/* imports to the template aliases.
 * Run after editing registry/cockpit — also chained from `npm run registry`.
 */
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const registryUi = join(root, "registry/cockpit/ui");
const registryLib = join(root, "registry/cockpit/lib");
const registryGlobals = join(root, "registry/cockpit/globals.css");
const templateUi = join(root, "templates/cockpit-web/src/components/ui");
const templateLib = join(root, "templates/cockpit-web/src/lib");
const templateGlobals = join(root, "templates/cockpit-web/src/app/globals.css");

function rewriteImports(source) {
  return source
    .replaceAll("@/registry/cockpit/lib/utils", "@/lib/utils")
    .replaceAll("@/registry/cockpit/lib/control", "@/lib/control")
    .replaceAll("@/registry/cockpit/lib/math", "@/lib/math")
    .replaceAll("@/registry/cockpit/lib/glyphs", "@/lib/glyphs")
    .replaceAll("@/registry/cockpit/ui/", "@/components/ui/")
    .replaceAll("@/registry/cockpit/blocks/", "@/components/");
}

function syncDir(srcDir, destDir, { rewrite = true } = {}) {
  if (!existsSync(srcDir)) {
    console.error(`Missing ${srcDir}`);
    process.exit(1);
  }
  mkdirSync(destDir, { recursive: true });
  let count = 0;
  for (const file of readdirSync(srcDir)) {
    if (!file.endsWith(".tsx") && !file.endsWith(".ts")) continue;
    const raw = readFileSync(join(srcDir, file), "utf8");
    writeFileSync(join(destDir, file), rewrite ? rewriteImports(raw) : raw);
    count += 1;
  }
  return count;
}

const uiCount = syncDir(registryUi, templateUi);
const libCount = syncDir(registryLib, templateLib);

const blocksDir = join(root, "registry/cockpit/blocks");
const templateComponents = join(root, "templates/cockpit-web/src/components");
let blockCount = 0;
if (existsSync(blocksDir)) {
  for (const file of readdirSync(blocksDir)) {
    if (!file.endsWith(".tsx") && !file.endsWith(".ts")) continue;
    writeFileSync(
      join(templateComponents, file),
      rewriteImports(readFileSync(join(blocksDir, file), "utf8")),
    );
    blockCount += 1;
  }
}

// Template globals: same theme, scan only this app.
const globalsBody = readFileSync(registryGlobals, "utf8")
  .replace(
    "/* Scan registry + template so chart/viz utilities are generated */\n@source \"./**/*.{ts,tsx}\";\n@source \"../../templates/**/*.{ts,tsx}\";\n",
    "/* Scan this app so chart/viz utilities are generated */\n@source \"../**/*.{ts,tsx}\";\n",
  );
writeFileSync(templateGlobals, globalsBody);

console.log(
  `Synced template UI: ${uiCount} atoms, ${libCount} lib files, ${blockCount} blocks, globals.css`,
);

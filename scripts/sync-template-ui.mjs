#!/usr/bin/env node
/**
 * Sync registry UI atoms (+ viz-panel, globals) into templates/hci-web.
 * Rewrites @/registry/default/* imports to the template aliases.
 * Run after editing registry/default — also chained from `npm run registry`.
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
const registryUi = join(root, "registry/default/ui");
const registryLib = join(root, "registry/default/lib");
const registryGlobals = join(root, "registry/default/globals.css");
const templateUi = join(root, "templates/hci-web/src/components/ui");
const templateLib = join(root, "templates/hci-web/src/lib");
const templateGlobals = join(root, "templates/hci-web/src/app/globals.css");

function rewriteImports(source) {
  return source
    .replaceAll("@/registry/default/lib/utils", "@/lib/utils")
    .replaceAll("@/registry/default/lib/control", "@/lib/control")
    .replaceAll("@/registry/default/lib/math", "@/lib/math")
    .replaceAll("@/registry/default/ui/", "@/components/ui/")
    .replaceAll("@/registry/default/blocks/", "@/components/");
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

const blocksDir = join(root, "registry/default/blocks");
const templateComponents = join(root, "templates/hci-web/src/components");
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

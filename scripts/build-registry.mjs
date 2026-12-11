#!/usr/bin/env node
/**
 * Build static shadcn registry JSON under public/r from registry.json.
 * Mirrors `npx shadcn build` enough for GitHub / static hosting.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8"));
const outDir = join(root, "public/r");

mkdirSync(outDir, { recursive: true });

const catalog = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: registry.name,
  homepage: registry.homepage,
  items: registry.items.map(({ files, ...item }) => ({
    ...item,
    files: files?.map(({ path, type, target }) => ({ path, type, target })),
  })),
};

writeFileSync(join(outDir, "registry.json"), JSON.stringify(catalog, null, 2) + "\n");

for (const item of registry.items) {
  const built = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: item.dependencies,
    registryDependencies: item.registryDependencies,
    cssVars: item.cssVars,
    files: (item.files ?? []).map((file) => {
      const content = readFileSync(join(root, file.path), "utf8");
      return {
        path: file.path,
        type: file.type,
        target: file.target,
        content,
      };
    }),
  };

  writeFileSync(join(outDir, `${item.name}.json`), JSON.stringify(built, null, 2) + "\n");
}

console.log(`Built ${registry.items.length} registry items → public/r`);

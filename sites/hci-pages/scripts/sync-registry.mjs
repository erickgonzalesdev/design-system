#!/usr/bin/env node
/**
 * Copy built registry JSON (public/r) into this site's public/r for Cloudflare Pages.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const monorepoRoot = join(siteRoot, "../..");
const src = join(monorepoRoot, "public/r");
const dest = join(siteRoot, "public/r");

if (!existsSync(src)) {
  console.error("Missing public/r — run `npm run registry` from the repo root first.");
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dirname(dest), { recursive: true });
cpSync(src, dest, { recursive: true });
console.log(`Synced registry → sites/hci-pages/public/r`);

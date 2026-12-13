#!/usr/bin/env node
/**
 * Copy built monorepo registry JSON into this app's public/r
 * so the live Cloudflare demo also hosts the installable shadcn registry.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const monorepoRoot = join(appRoot, "../..");
const src = join(monorepoRoot, "public/r");
const dest = join(appRoot, "public/r");

if (!existsSync(src)) {
  console.error("Missing public/r — run `npm run registry` from the repo root first.");
  process.exit(1);
}

rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });
console.log("Synced registry → templates/cockpit-web/public/r");

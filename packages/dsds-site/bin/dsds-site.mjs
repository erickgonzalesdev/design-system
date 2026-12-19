#!/usr/bin/env node
import { buildSite } from "../src/build.mjs";
import { validateRepo } from "../src/validate.mjs";
import { resolveSource } from "../src/source.mjs";

function usage() {
  console.log(`dsds-site — generate a documentation site from a DSDS + DTCG repository

Usage:
  dsds-site build --src <path-or-git-url> [--out <dir>]
  dsds-site validate --src <path-or-git-url>

The source must contain DSDS documents and DTCG tokens. A catalog at
dsds/catalog.json is used when present; otherwise the generator discovers
*.dsds.yaml files that contain a system entry.

Examples:
  dsds-site build --src ../design-system --out ./dist
  dsds-site build --src https://github.com/erickgonzalesdev/design-system --out ./dist
`);
}

function arg(flag, fallback) {
  const i = process.argv.indexOf(flag);
  if (i === -1) return fallback;
  return process.argv[i + 1];
}

const cmd = process.argv[2];
if (!cmd || cmd === "-h" || cmd === "--help") {
  usage();
  process.exit(cmd ? 0 : 1);
}

const src = arg("--src");
if (!src) {
  usage();
  process.exit(1);
}

const resolved = await resolveSource(src);

if (cmd === "validate") {
  const result = validateRepo(resolved);
  for (const warning of result.warnings) console.warn(`warn  ${warning}`);
  for (const error of result.errors) console.error(`error ${error}`);
  console.log(`${result.errors.length} error(s), ${result.warnings.length} warning(s)`);
  process.exit(result.errors.length ? 1 : 0);
}

if (cmd === "build") {
  const out = arg("--out", "dist");
  const result = validateRepo(resolved);
  if (result.errors.length) {
    for (const error of result.errors) console.error(`error ${error}`);
    process.exit(1);
  }
  const summary = buildSite(resolved, out);
  console.log(`Wrote ${summary.pages} page(s) to ${summary.out}`);
  process.exit(0);
}

usage();
process.exit(1);

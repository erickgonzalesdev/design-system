import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { discover, loadDocumentGraph, loadTokens } from "./load.mjs";

const LEVELS = new Set(["must", "should", "may", "should-not", "must-not"]);
const KINDS = new Set(["system", "component", "token", "theme", "entry"]);

function pointerExists(file, pointer) {
  if (!pointer) return true;
  const json = JSON.parse(readFileSync(file, "utf8"));
  let node = json;
  for (const part of pointer.replace(/^\//, "").split("/").filter(Boolean)) {
    if (!node || typeof node !== "object" || !(part in node)) return false;
    node = node[part];
  }
  return Boolean(node && typeof node === "object" && "$value" in node);
}

export function validateRepo(src) {
  const errors = [];
  const warnings = [];
  let systems;
  try {
    systems = discover(src);
  } catch (error) {
    return { errors: [error.message], warnings };
  }

  for (const system of systems) {
    if (!existsSync(system.document)) {
      errors.push(`${system.id}: missing document ${system.document}`);
      continue;
    }
    const graph = loadDocumentGraph(system.document);
    const ids = new Set();
    let systemCount = 0;
    for (const entry of graph.entries) {
      const where = `${system.id}:${entry.id || "(missing id)"}`;
      for (const field of ["id", "kind", "name", "description"]) {
        if (!entry[field]) errors.push(`${where}: missing ${field}`);
      }
      if (entry.kind && !KINDS.has(entry.kind) && !String(entry.kind).includes(".")) {
        errors.push(`${where}: unknown kind ${entry.kind}`);
      }
      if (entry.id) {
        if (ids.has(entry.id)) errors.push(`${where}: duplicate id`);
        ids.add(entry.id);
      }
      if (entry.kind === "system") systemCount += 1;
      if (!Array.isArray(entry.sections) || entry.sections.length === 0) {
        errors.push(`${where}: sections must be a non-empty array`);
      }
      for (const section of entry.sections || []) {
        if (!section.kind || !section.for) errors.push(`${where}: section needs kind and for`);
        if (!section.items && !section.freeform) errors.push(`${where}: section needs items or freeform`);
        if (section.kind === "guidelines") {
          for (const item of section.items || []) {
            if (item.level && !LEVELS.has(item.level)) errors.push(`${where}: bad guideline level ${item.level}`);
            if (!item.statement && !item.refs) errors.push(`${where}: guideline needs a statement`);
            if ((item.level === "must" || item.level === "must-not") && !item.checks) {
              warnings.push(`${where}: ${item.level} guideline has no checks`);
            }
          }
        }
      }
      if (entry.kind === "token" || entry.kind === "theme") {
        if (!entry.source) errors.push(`${where}: ${entry.kind} needs source`);
        else {
          const href = typeof entry.source === "string" ? entry.source : entry.source.href;
          const [filePart, pointer] = String(href).split("#");
          const file = resolve(dirname(entry._file), filePart);
          if (!existsSync(file)) errors.push(`${where}: source not found ${href}`);
          else if (entry.kind === "token" && pointer && !pointerExists(file, pointer)) {
            errors.push(`${where}: token pointer not found ${href}`);
          }
        }
      }
      if (entry.kind === "component" && entry.source) {
        const href = typeof entry.source === "string" ? entry.source : entry.source.href;
        const file = resolve(dirname(entry._file), href);
        if (!existsSync(file)) warnings.push(`${where}: component source not found ${href}`);
      }
    }
    if (systemCount !== 1) errors.push(`${system.id}: expected one system entry, found ${systemCount}`);

    try {
      const tokens = loadTokens(system.tokensDir, system.defaultTheme);
      if (tokens.size === 0) errors.push(`${system.id}: no DTCG tokens loaded from ${system.tokensDir}`);
      for (const [path, token] of tokens) {
        if (!token.$type && typeof token.$value !== "string") {
          warnings.push(`${system.id}: token ${path} has no $type`);
        }
        if (token.$type === "color" && token.$value && typeof token.$value === "object" && !token.$value.colorSpace) {
          errors.push(`${system.id}: color ${path} is missing colorSpace`);
        }
      }
    } catch (error) {
      errors.push(`${system.id}: ${error.message}`);
    }
  }

  return { errors, warnings };
}

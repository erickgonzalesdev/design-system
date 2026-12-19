import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parse } from "yaml";

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function readYaml(path) {
  return parse(readFileSync(path, "utf8"));
}

export function discover(src) {
  const root = resolve(src);
  const catalogPath = join(root, "dsds", "catalog.json");
  if (existsSync(catalogPath)) {
    const catalog = readJson(catalogPath);
    return catalog.systems.map((system) => ({
      id: system.id,
      document: resolve(root, "dsds", system.document),
      tokensDir: resolve(root, "dsds", system.tokens),
      defaultTheme: system.defaultTheme || null,
      root,
    }));
  }

  const dsdsRoot = existsSync(join(root, "dsds")) ? join(root, "dsds") : root;
  const docs = walk(dsdsRoot).filter((path) => path.endsWith(".dsds.yaml") || path.endsWith(".dsds.yml"));
  const systems = [];
  for (const document of docs) {
    const doc = readYaml(document);
    const system = (doc.entries || []).find((entry) => entry.kind === "system");
    if (!system) continue;
    const id = system.id.replace(/-system$/, "");
    const tokensDir = existsSync(join(root, "tokens", id))
      ? join(root, "tokens", id)
      : existsSync(join(root, "tokens"))
        ? join(root, "tokens")
        : dirname(document);
    systems.push({ id, document, tokensDir, defaultTheme: null, root });
  }
  if (!systems.length) throw new Error(`No DSDS system entry found under ${root}`);
  return systems;
}

export function loadDocumentGraph(documentPath) {
  const seen = new Set();
  const entries = [];
  const files = [];

  function visit(path) {
    const abs = resolve(path);
    if (seen.has(abs)) return;
    seen.add(abs);
    const doc = readYaml(abs);
    files.push({ path: abs, doc });
    for (const entry of doc.entries || []) entries.push({ ...entry, _file: abs });
    const refs = [...(doc.refs || []), ...((doc.entries || []).flatMap((entry) => entry.refs || []))];
    for (const ref of refs) {
      if (ref?.rel === "file" && ref.href) visit(resolve(dirname(abs), ref.href));
    }
  }

  visit(documentPath);
  return { entries, files };
}

function isToken(node) {
  return node && typeof node === "object" && Object.prototype.hasOwnProperty.call(node, "$value");
}

export function flattenTokens(node, prefix = [], out = []) {
  if (!node || typeof node !== "object") return out;
  if (isToken(node)) {
    out.push({ path: prefix.join("."), token: node });
    return out;
  }
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    flattenTokens(child, [...prefix, key], out);
  }
  return out;
}

export function loadTokens(tokensDir, themeName) {
  const files = [];
  const candidates = [
    join(tokensDir, "primitives.tokens.json"),
    join(tokensDir, "semantic.tokens.json"),
  ];
  for (const path of candidates) {
    if (existsSync(path)) files.push(readJson(path));
  }
  if (!files.length) {
    for (const path of walk(tokensDir).filter((p) => p.endsWith(".tokens.json") || p.endsWith(".json"))) {
      if (path.includes(`${join("themes")}`)) continue;
      files.push(readJson(path));
    }
  }
  const themePath = themeName ? join(tokensDir, "themes", `${themeName}.tokens.json`) : null;
  if (themePath && existsSync(themePath)) files.push(readJson(themePath));

  const map = new Map();
  for (const file of files) {
    for (const item of flattenTokens(file)) {
      const value = item.token?.$value;
      const selfAlias = typeof value === "string" && value === `{${item.path}}`;
      if (selfAlias && map.has(item.path)) continue;
      map.set(item.path, item.token);
    }
  }
  return map;
}

export function resolveToken(map, path, stack = []) {
  const token = map.get(path);
  if (!token) return null;
  if (stack.includes(path)) throw new Error(`Circular token alias: ${[...stack, path].join(" -> ")}`);
  const value = token.$value;
  if (typeof value === "string" && /^\{.+\}$/.test(value)) {
    return resolveToken(map, value.slice(1, -1), [...stack, path]);
  }
  return { path, type: token.$type, value, description: token.$description, extensions: token.$extensions };
}

export function listThemes(tokensDir) {
  const dir = join(tokensDir, "themes");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith(".tokens.json"))
    .map((name) => name.replace(/\.tokens\.json$/, ""));
}

export function relFrom(root, path) {
  return relative(root, path);
}

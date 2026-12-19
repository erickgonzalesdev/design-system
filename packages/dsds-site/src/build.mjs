import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { discover, listThemes, loadDocumentGraph, loadTokens, resolveToken } from "./load.mjs";
import { swatchValue, tokensToCss } from "./css.mjs";

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function md(value) {
  return esc(value).replaceAll("\n", "<br />");
}

function page({ title, system, systems, theme, themes, body, cssHref, homeHref }) {
  const nav = systems
    .map((item) => `<a href="${esc(item.href)}"${item.id === system?.id ? ' aria-current="page"' : ""}>${esc(item.name)}</a>`)
    .join("");
  const themeNav = (themes || [])
    .map((name) => `<a href="#" data-theme="${esc(name)}">${esc(name)}</a>`)
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <link rel="stylesheet" href="${esc(cssHref)}" data-tokens />
</head>
<body>
  <header class="site-header">
    <a class="brand" href="${esc(homeHref)}">DSDS</a>
    <nav>${nav}</nav>
    ${themeNav ? `<nav class="themes">${themeNav}</nav>` : ""}
  </header>
  <main>
    ${body}
  </main>
  <script>
    document.querySelectorAll("[data-theme]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const sheet = document.querySelector("[data-tokens]");
        if (sheet) sheet.setAttribute("href", "./tokens-" + link.getAttribute("data-theme") + ".css");
      });
    });
  </script>
</body>
</html>
`;
}

const BASE_CSS = `
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; }
body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-body, var(--font-sans));
  line-height: 1.45;
}
a { color: inherit; }
.site-header {
  display: flex;
  gap: 1rem;
  align-items: baseline;
  padding: 1rem var(--space-md, 16px);
  border-bottom: 1px solid var(--border);
}
.site-header nav { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.brand { font-weight: 600; text-decoration: none; }
main { max-width: 72rem; margin: 0 auto; padding: 1.5rem var(--space-md, 16px) 4rem; }
h1, h2, h3 { font-weight: 600; line-height: 1.2; }
.lede { color: var(--muted-foreground); max-width: 42rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr)); gap: 0.75rem; }
.swatch { border: 1px solid var(--border); padding: 0.5rem; }
.swatch .chip { height: 2.5rem; border: 1px solid var(--border); margin-bottom: 0.4rem; }
.rule { border-top: 1px solid var(--border); padding: 0.75rem 0; }
.level { font-family: var(--font-mono); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em; }
.muted { color: var(--muted-foreground); }
.sample {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--border);
  background: var(--primary);
  color: var(--primary-foreground);
  padding: 0.35rem 0.7rem;
  border-radius: var(--radius);
  font: inherit;
}
.stack { display: flex; flex-direction: column; gap: 0.5rem; }
`;

function renderGuidelines(section) {
  const items = (section.items || [])
    .map(
      (item) => `<div class="rule">
        <div class="level">${esc(item.level || "")}</div>
        <div>${md(item.statement || "")}</div>
        ${item.checks ? `<div class="muted">${esc(item.checks.map((c) => c.note || c.kind).join(" · "))}</div>` : ""}
      </div>`,
    )
    .join("");
  return `<section><h2>${esc(section.title || "Guidelines")}</h2>${items}</section>`;
}

function renderSection(section) {
  if (section.for === "agent") return "";
  if (section.kind === "guidelines") return renderGuidelines(section);
  if (section.kind === "definitions") {
    const items = (section.items || [])
      .map((item) => `<div class="rule"><strong>${esc(item.term)}</strong><div>${md(item.definition)}</div></div>`)
      .join("");
    return `<section><h2>${esc(section.title || "Definitions")}</h2>${items}</section>`;
  }
  if (section.kind === "examples") {
    const items = (section.items || [])
      .map((item) => `<div class="rule"><strong>${esc(item.title)}</strong><div>${md(item.description || "")}</div></div>`)
      .join("");
    return `<section><h2>${esc(section.title || "Examples")}</h2>${items}</section>`;
  }
  const free = (section.freeform || [])
    .map((item) => `<div class="rule"><strong>${esc(item.title || "")}</strong><div>${md(item.body || "")}</div></div>`)
    .join("");
  return `<section><h2>${esc(section.title || "")}</h2>${free}</section>`;
}

function renderCombos(entry) {
  if (!entry.combos?.length) return "";
  const items = entry.combos
    .map(
      (combo) => `<div class="rule">
        <div class="level">${esc(combo.level)}</div>
        <div>${esc(combo.subject)} → ${(combo.items || []).map(esc).join(", ")}</div>
        ${combo.note ? `<div class="muted">${md(combo.note)}</div>` : ""}
      </div>`,
    )
    .join("");
  return `<section><h2>Pairing rules</h2>${items}</section>`;
}

function renderTraits(entry) {
  if (!entry.traits?.length) return "";
  return entry.traits
    .map((trait) => {
      const values = (trait.values || [])
        .map((value) => `<li><strong>${esc(value.id)}</strong> — ${md(value.description || "")}</li>`)
        .join("");
      return `<section><h2>${esc(trait.name || trait.id)}</h2><ul>${values}</ul></section>`;
    })
    .join("");
}

function foundationSwatches(kind, tokens) {
  const paths = [...tokens.keys()].filter((path) => {
    if (kind.includes("color")) return path.startsWith("color.");
    if (kind.includes("spacing")) return path.startsWith("space.");
    if (kind.includes("typography")) return path.startsWith("font.") || path.startsWith("typography.");
    return false;
  });
  if (!paths.length) return "";
  const cards = paths
    .map((path) => {
      const css = swatchValue(tokens, path);
      if (path.startsWith("color.") && typeof css === "string") {
        return `<div class="swatch"><div class="chip" style="background:${esc(css)}"></div><div>${esc(path)}</div><div class="muted">${esc(css)}</div></div>`;
      }
      if (path.startsWith("typography.") && css && typeof css === "object") {
        return `<div class="swatch"><div style="font-family:${esc(css.fontFamily)};font-size:${esc(css.fontSize)};font-weight:${esc(css.fontWeight)};letter-spacing:${esc(css.letterSpacing)}">${esc(path)}</div></div>`;
      }
      return `<div class="swatch"><div>${esc(path)}</div><div class="muted">${esc(typeof css === "string" ? css : "")}</div></div>`;
    })
    .join("");
  return `<section><h2>Tokens</h2><div class="grid">${cards}</div></section>`;
}

function write(path, contents) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
}

export function buildSite(src, outDir) {
  const systems = discover(src);
  const out = join(process.cwd(), outDir);
  mkdirSync(out, { recursive: true });

  const indexSystems = systems.map((system) => ({
    id: system.id,
    name: system.id,
    href: `./${system.id}/index.html`,
  }));

  write(
    join(out, "index.html"),
    page({
      title: "Design systems",
      systems: indexSystems,
      homeHref: "./index.html",
      cssHref: "./site.css",
      body: `<h1>Design systems</h1><p class="lede">Generated from DSDS documents and DTCG tokens.</p><ul>${indexSystems
        .map((item) => `<li><a href="${esc(item.href)}">${esc(item.name)}</a></li>`)
        .join("")}</ul>`,
    }),
  );
  write(join(out, "site.css"), `:root{--background:#fff;--foreground:#111;--border:#ccc;--font-sans:system-ui,sans-serif;--space-md:16px;--muted-foreground:#666;--primary:#111;--primary-foreground:#fff;--radius:0}${BASE_CSS}`);

  let pages = 1;
  for (const system of systems) {
    const graph = loadDocumentGraph(system.document);
    const systemEntry = graph.entries.find((entry) => entry.kind === "system");
    const themes = listThemes(system.tokensDir);
    const theme = system.defaultTheme || themes[0] || null;
    const tokens = loadTokens(system.tokensDir, theme);
    const sysDir = join(out, system.id);
    for (const themeName of themes.length ? themes : [theme]) {
      const themeTokens = loadTokens(system.tokensDir, themeName);
      write(join(sysDir, `tokens-${themeName || "default"}.css`), `${tokensToCss(themeTokens)}\n${BASE_CSS}`);
    }
    const cssName = `tokens-${theme || "default"}.css`;
    write(join(sysDir, "tokens.css"), `${tokensToCss(tokens)}\n${BASE_CSS}`);

    const localNav = systems.map((item) => ({
      id: item.id,
      name: item.id,
      href: item.id === system.id ? "./index.html" : `../${item.id}/index.html`,
    }));

    const links = graph.entries
      .filter((entry) => entry.kind !== "system")
      .map((entry) => `<li><a href="./${esc(entry.id)}.html">${esc(entry.name)}</a> <span class="muted">${esc(entry.kind)}</span></li>`)
      .join("");

    const overview = `
      <h1>${esc(systemEntry?.name || system.id)}</h1>
      <p class="lede">${md(systemEntry?.description || "")}</p>
      <p><button class="sample" type="button">Primary sample</button></p>
      ${(systemEntry?.sections || []).map(renderSection).join("")}
      <section><h2>Entries</h2><ul>${links}</ul></section>
    `;
    write(
      join(sysDir, "index.html"),
      page({
        title: systemEntry?.name || system.id,
        system,
        systems: localNav,
        themes,
        homeHref: "../index.html",
        cssHref: "./tokens.css",
        body: overview,
      }),
    );
    pages += 1;

    for (const entry of graph.entries.filter((item) => item.kind !== "system")) {
      const tokenNote =
        entry.kind === "token"
          ? `<p class="muted">Value source: ${esc(typeof entry.source === "string" ? entry.source : entry.source?.href || "")}</p>
             <p>Resolved: ${esc(String(swatchValue(tokens, entry.id) ?? ""))}</p>`
          : "";
      const foundation = entry.kind === "entry" ? foundationSwatches(entry.id, tokens) : "";
      const body = `
        <p class="muted"><a href="./index.html">${esc(systemEntry?.name || system.id)}</a> · ${esc(entry.kind)}</p>
        <h1>${esc(entry.name)}</h1>
        <p class="lede">${md(entry.description)}</p>
        ${entry.kind === "component" ? `<p><button class="sample" type="button">${esc(entry.name)}</button></p>` : ""}
        ${tokenNote}
        ${foundation}
        ${(entry.sections || []).map(renderSection).join("")}
        ${renderTraits(entry)}
        ${renderCombos(entry)}
      `;
      write(
        join(sysDir, `${entry.id}.html`),
        page({
          title: `${entry.name} · ${systemEntry?.name || system.id}`,
          system,
          systems: localNav,
          themes,
          homeHref: "../index.html",
          cssHref: "./tokens.css",
          body,
        }),
      );
      pages += 1;
    }
  }

  return { pages, out };
}

# dsds-site

Static documentation generator for a design system that keeps **DTCG** token values and **DSDS** usage docs in Git.

This package is the reusable generator. It does not contain Cockpit, Utopia, or Normie rules. Point it at any repo that has DSDS documents and DTCG tokens.

A separate GitHub repository was preferred. This checkout could not create one, so the generator lives here as its own package with its own `package.json` and README.

## What it reads

- DSDS 0.25.1 YAML (`schemaVersion`, `name`, `entries`)
- Split documents linked with `rel: file`
- DTCG 2025.10 JSON (`primitives`, `semantic`, and `themes/*.tokens.json`)
- Optional `dsds/catalog.json` listing systems, token folders, and the default theme

If there is no catalog, it discovers `*.dsds.yaml` files that contain a `kind: system` entry.

## Commands

```bash
cd packages/dsds-site
npm install
node ./bin/dsds-site.mjs validate --src ../..
node ./bin/dsds-site.mjs build --src ../.. --out ./dist
```

`--src` may be a local folder or a Git URL. The build writes plain HTML and CSS.

From the design-system repo root:

```bash
npm run docs:validate
npm run docs:build
```

Open `packages/dsds-site/dist/index.html`.

## What the site shows

- System overview and principles
- Foundation pages with swatches generated from DTCG tokens
- Component pages with when-to-use / how-to-use guidelines, traits, examples, and pairing rules
- CSS custom properties generated from the system's own tokens, so the docs chrome uses that system

Agent-only sections (`for: agent`) are omitted from the human site.

## Updating docs

1. Change DTCG files under `/tokens` (or re-run `node scripts/build-dtcg-tokens.mjs` after source token edits).
2. Change DSDS YAML under `/dsds`.
3. Run `npm run docs:validate` and `npm run docs:build`.

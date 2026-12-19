# DSDS documentation

Usage rules, guidelines, component docs, and relationships live here as [DSDS 0.25.1](https://designsystemdocspec.org/) YAML.

| Path | Role |
| --- | --- |
| `catalog.json` | Systems the site generator should load |
| `<system>.dsds.yaml` | System entry and `rel: file` links |
| `<system>/color.dsds.yaml` | Color foundation + key token entries |
| `<system>/typography.dsds.yaml` | Type foundation |
| `<system>/spacing.dsds.yaml` | Spacing, radius, and shadow token entries |
| `<system>/theme-*.dsds.yaml` | Theme entries pointing at DTCG theme files |
| `<system>/<component>.dsds.yaml` | Component guidelines, traits, examples, combos |

Token entries use `kind: token` and a `source` pointer into `/tokens`. They do not store `$value`.

Guideline levels: `must`, `should`, `may`, `should-not`, `must-not`.

Regenerate the current documents:

```bash
node scripts/write-dsds.mjs
npm run docs:validate
```

The existing `DESIGN.md` files remain the long-form narrative. DSDS is the structured source for rules and relationships.

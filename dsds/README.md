# DSDS documentation

Usage rules, guidelines, component docs, and relationships are DSDS 0.25.1 YAML.

| Path | Role |
| --- | --- |
| `catalog.json` | Systems the site generator loads |
| `<system>.dsds.yaml` | System entry and links to the split files |
| `<system>/narrative.dsds.yaml` | Long-form design narrative |
| `<system>/color.dsds.yaml` | Color foundation and key token entries |
| `<system>/typography.dsds.yaml` | Type foundation |
| `<system>/spacing.dsds.yaml` | Spacing, radius, and shadow |
| `<system>/theme-*.dsds.yaml` | Theme entries pointing at DTCG theme files |
| `<system>/<component>.dsds.yaml` | Component guidelines, traits, examples, and pairing rules |

Token entries use `kind: token` and a `source` pointer into `/tokens`. They do not store values.

Guideline levels: `must`, `should`, `may`, `should-not`, `must-not`.

```bash
npm run docs:validate
npm run docs:build
```

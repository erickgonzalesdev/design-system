# DSDS

DSDS 0.25.1 documents for Cockpit, Utopia, and Normie.

| Path | Role |
| --- | --- |
| `catalog.json` | Systems a docs generator should load |
| `<system>.dsds.yaml` | System entry and links to split files |
| `<system>/narrative.dsds.yaml` | Design narrative |
| `<system>/color.dsds.yaml` | Color foundation and token entries |
| `<system>/typography.dsds.yaml` | Type foundation |
| `<system>/spacing.dsds.yaml` | Spacing, radius, and shadow |
| `<system>/theme-*.dsds.yaml` | Theme entries |
| `<system>/<component>.dsds.yaml` | Component guidelines, traits, and pairing rules |

Token entries use `kind: token` and a `source` pointer into `/tokens`.

Guideline levels: `must`, `should`, `may`, `should-not`, `must-not`.

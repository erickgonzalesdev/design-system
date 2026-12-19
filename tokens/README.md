# Tokens (DTCG 2025.10)

Token **values** live here in the W3C Design Tokens Community Group format.

| File | Role |
| --- | --- |
| `<system>/primitives.tokens.json` | Raw values: color, dimension, font family, weight, shadow |
| `<system>/semantic.tokens.json` | Semantic aliases such as `color.primary`, `space.md`, typography composites |
| `<system>/themes/*.tokens.json` | Theme overrides |

DSDS token and theme entries point at these files. They do not copy the values.

`systems/<id>/tokens.json` remains the legacy snapshot used by the existing shadcn pipeline. The DTCG files are the structured source for documentation and the DSDS site generator. Both are generated from the same current values; do not restyle a system by editing only one side.

Regenerate:

```bash
node scripts/build-dtcg-tokens.mjs
```

Letter-spacing in Cockpit is authored in `em`. DTCG dimension units are `px` and `rem`, so typography composites store the px equivalent at that style’s size and keep the original CSS value in `$extensions.org.hci.letterSpacingCss`.

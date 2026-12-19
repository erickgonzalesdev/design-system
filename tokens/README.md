# Tokens (DTCG 2025.10)

These files are the token values for Cockpit, Utopia, and Normie.

| File | Role |
| --- | --- |
| `<system>/primitives.tokens.json` | Raw color, dimension, font, weight, and shadow values |
| `<system>/semantic.tokens.json` | Semantic aliases such as `color.primary` and `space.md` |
| `<system>/themes/*.tokens.json` | Theme overrides |

DSDS token and theme entries point here. They do not copy the values.

The shadcn themes in `registry/*/globals.css` still publish the same values as CSS variables. When a value changes, update the DTCG file and the matching CSS variable together. Do not restyle a system while editing tokens.

`scripts/build-dtcg-tokens.mjs` is the migration snapshot that produced these files. After this cutover, edit the JSON directly.

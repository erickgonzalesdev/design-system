# HCI design systems

This repository is the documentation source for three design systems:

| System | Rules | Tokens |
| --- | --- | --- |
| Cockpit | [`dsds/cockpit.dsds.yaml`](dsds/cockpit.dsds.yaml) | [`tokens/cockpit/`](tokens/cockpit/) |
| Utopia | [`dsds/utopia.dsds.yaml`](dsds/utopia.dsds.yaml) | [`tokens/utopia/`](tokens/utopia/) |
| Normie | [`dsds/normie.dsds.yaml`](dsds/normie.dsds.yaml) | [`tokens/normie/`](tokens/normie/) |

- **DSDS 0.25.1** (`dsds/`) holds usage rules, component documentation, and relationships.
- **DTCG 2025.10** (`tokens/`) holds token values. DSDS token and theme entries point at those files and do not copy the values.

A separate documentation site generator can read this repo, or any other repo with the same `/dsds` and `/tokens` layout, and render a docs site. This repository does not contain that generator or an application.

## Layout

```
dsds/
  catalog.json
  cockpit.dsds.yaml
  cockpit/
  utopia.dsds.yaml
  utopia/
  normie.dsds.yaml
  normie/
tokens/
  catalog.json
  cockpit/
  utopia/
  normie/
```

`dsds/catalog.json` lists each system, its root DSDS document, its token folder, and its default theme.

## Updating

1. Change token values in `tokens/<system>/`.
2. Change rules, guidelines, or component docs in `dsds/<system>/`.
3. Keep token entries pointed at the DTCG files. Do not paste values into DSDS.

Do not mix Cockpit, Utopia, and Normie aesthetics.

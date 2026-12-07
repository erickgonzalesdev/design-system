# HCI Qt mapping

Artifacts generated from `tokens/hci.tokens.json` via `node scripts/generate-tokens.mjs`.

| File | Use |
| --- | --- |
| `hci.qss` | Load with `QApplication::setStyleSheet` (or per-widget) for sharp chrome. |
| `hci.palette.json` | Map `qPaletteRoles` onto `QPalette::ColorRole` in C++. Custom accent/status/data roles live under `custom`. |

## Rules

- Keep `border-radius` at `0` everywhere.
- Application font: **Geist**. Mono: **Geist Mono**. Serif (rare): **Instrument Serif**.
- Prefer QSS + QPalette for global roles; dense scopes/timelines should paint with solid fills and sharp pens.

## Example

```cpp
QFile qss(":/hci/hci.qss");
if (qss.open(QFile::ReadOnly)) {
    qApp->setStyleSheet(QString::fromUtf8(qss.readAll()));
}
```

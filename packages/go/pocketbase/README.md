# PocketBase + HCI

PocketBase is a Go backend. Serve HCI CSS from the embedded filesystem and return HTML partials for HTMX swaps from Go hooks / custom routes.

## Serve CSS

In a PocketBase Go build (or sidecar HTTP server):

```go
import (
  "net/http"
  hci "github.com/erickgonzalesdev/design-system/packages/go"
)

mux := http.NewServeMux()
hci.MountStatic(mux, "/hci/static/")
hci.MountDemoStrip(mux, hci.NewDemoStripStore())
```

Or copy published files from `packages/go/static/` into PocketBase `pb_public/hci/`:

```
pb_public/hci/tokens.css
pb_public/hci/components.css
```

## HTML shell

```html
<link rel="stylesheet" href="/hci/tokens.css" />
<link rel="stylesheet" href="/hci/components.css" />
<script src="https://unpkg.com/htmx.org@2.0.4"></script>
```

Load Geist / Geist Mono in the host page. Keep backgrounds pure black; no gray fills or gradient backgrounds.

## HTMX + PocketBase APIs

Prefer server-rendered HTML fragments over JSON for UI chrome:

1. Custom Go route returns `hci/demo_strip` (or your panel) as `text/html`
2. Buttons use `hx-post` / `hx-target` / `hx-swap="outerHTML"`
3. PocketBase collections stay as data; HCI templates present them

Example partial render:

```go
w.Header().Set("Content-Type", "text/html; charset=utf-8")
_ = hci.Render(w, "hci/panel", hci.PanelModel{
  Body: "...channel rows...",
})
```

## JS SDK pages

If you use PocketBase’s JS SDK in a static page, still import HCI CSS and mark up with `.hci-button` / `.hci-panel` / `.hci-label`. Use HTMX only where the server returns HTML.

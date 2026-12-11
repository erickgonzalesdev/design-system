# HCI Design System — Go + HTMX (+ PocketBase)

Go package with embedded CSS, HTML partials, and HTMX demo handlers. Works with a plain `net/http` server or alongside PocketBase.

## Install

```bash
go get github.com/erickgonzalesdev/design-system/packages/go@main
```

Or a local replace:

```go
// go.mod
replace github.com/erickgonzalesdev/design-system/packages/go => ../design-system/packages/go
```

## Quick server

```go
mux := http.NewServeMux()
hci.MountStatic(mux, "/hci/static/")
hci.MountDemoStrip(mux, hci.NewDemoStripStore())
http.ListenAndServe(":8080", mux)
```

Example app: `examples/server` —

```bash
cd packages/go/examples/server
go run .
# http://127.0.0.1:8080
```

## Templates

| Name | Purpose |
| --- | --- |
| `hci/button` | Button / link with optional HTMX attrs |
| `hci/panel` | Bordered black panel |
| `hci/label` | Uppercase instrument label |
| `hci/demo_strip` | Mode + arm/capture strip (HTMX) |
| `hci/layout` | Minimal HTML shell + HTMX script |

```go
_ = hci.Render(w, "hci/button", hci.ButtonModel{
  Label:   "Capture",
  Variant: "accent",
  Size:    "sm",
  HX:      hci.HXAttrs{Post: "/capture", Target: "#panel", Swap: "outerHTML"},
})
```

## PocketBase

See [`pocketbase/README.md`](pocketbase/README.md) for `pb_public` CSS and HTML-fragment patterns.

## Rules

- Backgrounds `#000000` only — no gray fills / gradient backgrounds
- `border-radius: 0`
- Geist first; Instrument Serif almost never
- Prefer HTML partials + HTMX swaps for visible state

## Sync from tokens

From the monorepo root:

```bash
npm run tokens
```

Refreshes `static/{tokens,components}.css`.

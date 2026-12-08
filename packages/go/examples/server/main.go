package main

import (
	"html/template"
	"log"
	"net/http"

	hci "github.com/erickgonzalesdev/design-system/packages/go"
)

func main() {
	mux := http.NewServeMux()
	hci.MountStatic(mux, "/hci/static/")
	store := hci.NewDemoStripStore()
	hci.MountDemoStrip(mux, store)

	mux.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) {
		body, err := hci.RenderString("hci/demo_strip", hci.NormalizeDemoStrip(store.Snapshot()))
		if err != nil {
			http.Error(w, err.Error(), 500)
			return
		}
		_ = hci.Render(w, "hci/layout", map[string]any{
			"Title":  "HCI · Go + HTMX",
			"Styles": hci.StylesheetTags("/hci/static"),
			"Body":   template.HTML(body),
		})
	})

	log.Println("HCI Go+HTMX example on http://127.0.0.1:8080")
	log.Fatal(http.ListenAndServe("127.0.0.1:8080", mux))
}

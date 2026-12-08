package hci

import (
	"bytes"
	"embed"
	"fmt"
	"html/template"
	"io"
	"io/fs"
	"net/http"
	"strings"
)

//go:embed templates/*.html static/*.css
var embedded embed.FS

// StaticFS exposes tokens.css + components.css for http.FileServer / PocketBase.
func StaticFS() fs.FS {
	sub, err := fs.Sub(embedded, "static")
	if err != nil {
		panic(err)
	}
	return sub
}

// Templates returns parsed HCI partials (button, panel, label, demo_strip, layout).
func Templates() *template.Template {
	return template.Must(
		template.New("hci").Funcs(funcMap()).ParseFS(embedded, "templates/*.html"),
	)
}

func funcMap() template.FuncMap {
	return template.FuncMap{
		"hciClasses": func(parts ...string) string {
			out := make([]string, 0, len(parts))
			for _, p := range parts {
				p = strings.TrimSpace(p)
				if p != "" {
					out = append(out, p)
				}
			}
			return strings.Join(out, " ")
		},
		"pad3": func(n int) string {
			return fmt.Sprintf("%03d", n)
		},
	}
}

// ButtonModel drives the button partial.
type ButtonModel struct {
	Label   string
	Href    string
	Variant string // default | accent | ghost
	Size    string // sm | md | lg
	Type    string
	Disabled bool
	HX      HXAttrs
}

// HXAttrs are common HTMX attributes for instrument controls.
type HXAttrs struct {
	Get     string
	Post    string
	Target  string
	Swap    string
	Trigger string
	Include string
}

// PanelModel drives the panel partial.
type PanelModel struct {
	Tag     string
	Flush   bool
	Body    template.HTML
	Classes string
}

// LabelModel drives the label partial.
type LabelModel struct {
	Text      string
	Tone      string // primary | secondary | muted | accent
	Uppercase bool
	Classes   string
}

// DemoStripModel drives the HTMX demo strip.
type DemoStripModel struct {
	Mode   string
	Armed  bool
	Frames int
	Modes  []string
}

// Render executes a named template into w.
func Render(w io.Writer, name string, data any) error {
	return Templates().ExecuteTemplate(w, name, data)
}

// RenderString executes a named template to a string.
func RenderString(name string, data any) (string, error) {
	var buf bytes.Buffer
	if err := Render(&buf, name, data); err != nil {
		return "", err
	}
	return buf.String(), nil
}

// MountStatic registers GET /hci/static/ for CSS assets on a ServeMux.
func MountStatic(mux *http.ServeMux, prefix string) {
	if prefix == "" {
		prefix = "/hci/static/"
	}
	if !strings.HasSuffix(prefix, "/") {
		prefix += "/"
	}
	mux.Handle(prefix, http.StripPrefix(prefix, http.FileServer(http.FS(StaticFS()))))
}

// StylesheetTags returns <link> tags pointing at MountStatic assets.
func StylesheetTags(prefix string) template.HTML {
	if prefix == "" {
		prefix = "/hci/static"
	}
	prefix = strings.TrimRight(prefix, "/")
	return template.HTML(fmt.Sprintf(
		`<link rel="stylesheet" href="%s/tokens.css">`+"\n"+
			`<link rel="stylesheet" href="%s/components.css">`,
		prefix, prefix,
	))
}

// NormalizeDemoStrip fills defaults for the HTMX demo strip model.
func NormalizeDemoStrip(m DemoStripModel) DemoStripModel {
	if len(m.Modes) == 0 {
		m.Modes = []string{"EDIT", "TRANSPORT", "SCOPE"}
	}
	if m.Mode == "" {
		m.Mode = m.Modes[0]
	}
	return m
}

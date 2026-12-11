package hci

import (
	"net/http"
	"sync"
)

// DemoStripStore holds in-memory state for the HTMX demo strip.
type DemoStripStore struct {
	mu sync.Mutex
	DemoStripModel
}

func NewDemoStripStore() *DemoStripStore {
	return &DemoStripStore{
		DemoStripModel: NormalizeDemoStrip(DemoStripModel{}),
	}
}

func (s *DemoStripStore) Snapshot() DemoStripModel {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.DemoStripModel
}

func (s *DemoStripStore) setMode(mode string) DemoStripModel {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, m := range s.Modes {
		if m == mode {
			s.Mode = mode
			break
		}
	}
	return s.DemoStripModel
}

func (s *DemoStripStore) toggleArm() DemoStripModel {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.Armed = !s.Armed
	return s.DemoStripModel
}

func (s *DemoStripStore) capture() DemoStripModel {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.Armed {
		s.Frames++
	}
	return s.DemoStripModel
}

// MountDemoStrip registers HTMX endpoints that return the demo strip partial.
//
//	GET  /hci/demo          → full strip
//	POST /hci/demo/mode     → ?mode=EDIT|TRANSPORT|SCOPE
//	POST /hci/demo/arm      → toggle arm
//	POST /hci/demo/capture  → increment frames when armed
func MountDemoStrip(mux *http.ServeMux, store *DemoStripStore) {
	if store == nil {
		store = NewDemoStripStore()
	}

	write := func(w http.ResponseWriter, m DemoStripModel) {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		_ = Render(w, "hci/demo_strip", NormalizeDemoStrip(m))
	}

	mux.HandleFunc("GET /hci/demo", func(w http.ResponseWriter, r *http.Request) {
		write(w, store.Snapshot())
	})
	mux.HandleFunc("POST /hci/demo/mode", func(w http.ResponseWriter, r *http.Request) {
		write(w, store.setMode(r.URL.Query().Get("mode")))
	})
	mux.HandleFunc("POST /hci/demo/arm", func(w http.ResponseWriter, r *http.Request) {
		write(w, store.toggleArm())
	})
	mux.HandleFunc("POST /hci/demo/capture", func(w http.ResponseWriter, r *http.Request) {
		write(w, store.capture())
	})
}

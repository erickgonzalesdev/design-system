package hci_test

import (
	"strings"
	"testing"

	hci "github.com/erickgonzalesdev/design-system/packages/go"
)

func TestRenderButtonAndDemoStrip(t *testing.T) {
	btn, err := hci.RenderString("hci/button", hci.ButtonModel{
		Label:   "Capture",
		Variant: "accent",
		Size:    "sm",
		HX:      hci.HXAttrs{Post: "/capture", Target: "#panel", Swap: "outerHTML"},
	})
	if err != nil {
		t.Fatal(err)
	}
	for _, need := range []string{"hci-button--accent", "hx-post=\"/capture\"", "Capture"} {
		if !strings.Contains(btn, need) {
			t.Fatalf("button missing %q in %s", need, btn)
		}
	}

	strip, err := hci.RenderString("hci/demo_strip", hci.NormalizeDemoStrip(hci.DemoStripModel{
		Mode:   "EDIT",
		Armed:  true,
		Frames: 7,
	}))
	if err != nil {
		t.Fatal(err)
	}
	for _, need := range []string{"Disarm", "FRAMES 007", "MODE · EDIT", "hx-post=\"/hci/demo/arm\""} {
		if !strings.Contains(strip, need) {
			t.Fatalf("strip missing %q in %s", need, strip)
		}
	}
}

func TestStaticCSSEmbedded(t *testing.T) {
	data, err := hci.StaticFS().Open("tokens.css")
	if err != nil {
		t.Fatal(err)
	}
	defer data.Close()
}

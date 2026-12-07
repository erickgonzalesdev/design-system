import { useState } from "react";
import { Button, Label, Panel, hciTokens } from "@hci/react";

type SwatchEntry = readonly [name: string, value: string];

const colorGroups: { id: string; title: string; entries: SwatchEntry[] }[] = [
  {
    id: "surfaces",
    title: "Surfaces",
    entries: [
      ["background.base", hciTokens.color.background.base],
      ["background.elevated", hciTokens.color.background.elevated],
      ["surface.0", hciTokens.color.surface["0"]],
      ["surface.1", hciTokens.color.surface["1"]],
      ["surface.2", hciTokens.color.surface["2"]],
      ["surface.3", hciTokens.color.surface["3"]],
    ],
  },
  {
    id: "ink",
    title: "Ink & Borders",
    entries: [
      ["foreground.primary", hciTokens.color.foreground.primary],
      ["foreground.secondary", hciTokens.color.foreground.secondary],
      ["foreground.muted", hciTokens.color.foreground.muted],
      ["border.subtle", hciTokens.color.border.subtle],
      ["border.default", hciTokens.color.border.default],
      ["border.strong", hciTokens.color.border.strong],
    ],
  },
  {
    id: "signal",
    title: "Signal",
    entries: [
      ["accent.default", hciTokens.color.accent.default],
      ["accent.strong", hciTokens.color.accent.strong],
      ["status.success", hciTokens.color.status.success],
      ["status.warning", hciTokens.color.status.warning],
      ["status.error", hciTokens.color.status.error],
      ["status.info", hciTokens.color.status.info],
    ],
  },
  {
    id: "data",
    title: "Data / Graph",
    entries: (
      Object.entries(hciTokens.color.data) as [string, string][]
    ).map(([k, v]) => [`data.${k}`, v]),
  },
];

const typeRows = [
  { key: "4xl", sample: "Mission Control", style: { fontSize: "var(--hci-fontSize-4xl)", fontWeight: 600 } },
  { key: "3xl", sample: "Instrument readout", style: { fontSize: "var(--hci-fontSize-3xl)", fontWeight: 600 } },
  { key: "xl", sample: "Dense timeline header", style: { fontSize: "var(--hci-fontSize-xl)", fontWeight: 600 } },
  { key: "base", sample: "Primary UI copy for inspectors and panels.", style: { fontSize: "var(--hci-fontSize-base)" } },
  { key: "sm / mono", sample: "00:12:44.180  CH-A  -12.4 dB  LOCK", style: { fontSize: "var(--hci-fontSize-sm)", fontFamily: "var(--hci-font-mono)", fontVariantNumeric: "tabular-nums" } },
  { key: "xs label", sample: "MODE · EDIT · CHORD", style: { fontSize: "var(--hci-fontSize-xs)", letterSpacing: "var(--hci-letterSpacing-label)", textTransform: "uppercase" as const, color: "var(--hci-color-foreground-muted)" } },
];

const spacingKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

const nav = [
  { href: "#color", label: "Color" },
  { href: "#type", label: "Type" },
  { href: "#space", label: "Space" },
  { href: "#chrome", label: "Chrome" },
  { href: "#rules", label: "Rules" },
];

export function App() {
  const [active, setActive] = useState("#color");
  const [armed, setArmed] = useState(false);
  const [captures, setCaptures] = useState(0);

  return (
    <div className="demo-shell">
      <header className="demo-topbar">
        <div className="demo-brand">
          <span className="demo-brand-mark">HCI</span>
          <h1 className="demo-brand-title">Design System</h1>
        </div>
        <div className="demo-meta">
          <span>
            Ver <strong>0.1.0</strong>
          </span>
          <span>Radius 0</span>
          <span>Theme Dark</span>
          <span>
            Link <strong>Online</strong>
          </span>
        </div>
      </header>

      <div className="demo-main">
        <nav className="demo-nav" aria-label="Token sections">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              onClick={() => setActive(item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <main className="demo-content">
          <section className="demo-section" id="color">
            <div className="demo-section-head">
              <Label>Tokens / Color</Label>
              <h2>Instrument palette</h2>
              <p>
                Pure black surfaces only — hierarchy comes from borders and
                signal color, not gray fills. Phosphor amber accent plus a
                saturated data set for scopes, waveforms, and timelines.
              </p>
            </div>
            {colorGroups.map((group) => (
              <div key={group.id} className="demo-section">
                <Label tone="muted">{group.title}</Label>
                <div className="swatch-grid">
                  {group.entries.map(([name, value]) => (
                    <div className="swatch" key={name}>
                      <div
                        className="swatch-chip"
                        style={{ background: value }}
                        title={value}
                      />
                      <div className="swatch-meta">
                        <strong>{name}</strong>
                        <span>{value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="demo-section" id="type">
            <div className="demo-section-head">
              <Label>Tokens / Typography</Label>
              <h2>Geist primary — serif almost never</h2>
              <p>
                Dense scale tuned for instrument UIs. Mono carries timestamps,
                meters, and channel IDs. Instrument Serif exists in the token
                file but should almost never appear in product UI.
              </p>
            </div>
            <div className="type-stack">
              {typeRows.map((row) => (
                <div className="type-row" key={row.key}>
                  <code>{row.key}</code>
                  <div style={row.style}>{row.sample}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="demo-section" id="space">
            <div className="demo-section-head">
              <Label>Tokens / Spacing</Label>
              <h2>Tight, consistent density</h2>
              <p>
                Prefer compact padding over generous consumer-app spacing. All
                geometry stays sharp — radius is locked at zero.
              </p>
            </div>
            <div className="spacing-row">
              {spacingKeys.map((key) => (
                <div className="space-chip" key={key}>
                  <i style={{ height: hciTokens.spacing[key] }} />
                  <span>
                    {key} · {hciTokens.spacing[key]}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="demo-section" id="chrome">
            <div className="demo-section-head">
              <Label>Language / Chrome</Label>
              <h2>Panels, controls, scope</h2>
              <p>
                Not a full component library — a proof that the same tokens read
                as cockpit chrome in React (and map cleanly to Qt).
              </p>
            </div>
            <div className="chrome">
              <div className="chrome-scope">
                <div className="scope-grid" />
                <div className="scope-ring" />
                <div className="scope-cross" />
                <span className="scope-blip" />
                <span className="scope-blip" />
                <span className="scope-blip" />
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: 12,
                    zIndex: 2,
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <Label tone="accent">PPI Scope</Label>
                  <span
                    style={{
                      fontFamily: "var(--hci-font-mono)",
                      fontSize: "var(--hci-fontSize-2xs)",
                      color: "var(--hci-color-foreground-muted)",
                      letterSpacing: "var(--hci-letterSpacing-wide)",
                    }}
                  >
                    RNG 12.0 · BRG 047.3
                  </span>
                </div>
              </div>

              <div className="chrome-side">
                <Panel level={1} style={{ padding: "var(--hci-spacing-5)" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "var(--hci-spacing-5)",
                    }}
                  >
                    <Label>Inspector</Label>
                    <Label tone={armed ? "accent" : "muted"}>
                      {armed ? "Armed" : "Safe"}
                    </Label>
                  </div>
                  <div className="meter">
                    <Label tone="muted">Gain</Label>
                    <div className="meter-track">
                      <div className="meter-fill amber" />
                    </div>
                  </div>
                  <div className="meter" style={{ marginTop: 12 }}>
                    <Label tone="muted">Noise floor</Label>
                    <div className="meter-track">
                      <div className="meter-fill cyan" />
                    </div>
                  </div>
                  <div className="meter" style={{ marginTop: 12 }}>
                    <Label tone="muted">Lock</Label>
                    <div className="meter-track">
                      <div className="meter-fill green" />
                    </div>
                  </div>
                  <div className="controls" style={{ marginTop: 16 }}>
                    <Button size="sm" onClick={() => setArmed((v) => !v)}>
                      {armed ? "Disarm" : "Arm"}
                    </Button>
                    <Button
                      size="sm"
                      variant="accent"
                      onClick={() => setCaptures((n) => n + 1)}
                    >
                      Capture
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setArmed(false);
                        setCaptures(0);
                      }}
                    >
                      Reset
                    </Button>
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: "var(--hci-font-mono)",
                      fontSize: "var(--hci-fontSize-2xs)",
                      color: "var(--hci-color-foreground-muted)",
                      letterSpacing: "var(--hci-letterSpacing-wide)",
                      textTransform: "uppercase",
                    }}
                  >
                    Frames · {String(captures).padStart(3, "0")}
                  </div>
                </Panel>
              </div>
            </div>
          </section>

          <section className="demo-section" id="rules">
            <div className="demo-section-head">
              <Label>Constraints</Label>
              <h2>Non-negotiables</h2>
              <p>
                Shared across Qt and React. If a control violates these, it is
                outside the system.
              </p>
            </div>
            <div className="rules">
              <div className="rule">
                <h3>Sharp geometry</h3>
                <p>border-radius is always 0. No pills, soft cards, or optical rounding.</p>
              </div>
              <div className="rule">
                <h3>Pure black</h3>
                <p>Backgrounds and surfaces are `#000000` only. No gray fills. No gradient backgrounds. Separate with borders.</p>
              </div>
              <div className="rule">
                <h3>Saturated signal</h3>
                <p>No pastels. Accent and status colors stay vivid on pure black.</p>
              </div>
              <div className="rule">
                <h3>Geist first</h3>
                <p>UI is sans + mono. Instrument Serif is reserved for rare, explicit exceptions — never default chrome.</p>
              </div>
              <div className="rule">
                <h3>Visible state</h3>
                <p>Focus, mode, and selection are explicit. Never hover-only affordances.</p>
              </div>
              <div className="rule">
                <h3>One language</h3>
                <p>Same token roles in JSON, CSS variables, and Qt palette / QSS.</p>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="demo-status">
        <span>HCI · Shared visual language</span>
        <span>Qt QSS + React CSS variables</span>
        <span>tokens/hci.tokens.json</span>
      </footer>
    </div>
  );
}

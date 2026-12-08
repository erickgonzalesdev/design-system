import { Label, hciTokens } from "@hci/react";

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
    entries: (Object.entries(hciTokens.color.data) as [string, string][]).map(
      ([k, v]) => [`data.${k}`, v],
    ),
  },
];

const typeRows = [
  {
    key: "4xl",
    sample: "Mission Control",
    style: { fontSize: "var(--hci-fontSize-4xl)", fontWeight: 600 },
  },
  {
    key: "3xl",
    sample: "Instrument readout",
    style: { fontSize: "var(--hci-fontSize-3xl)", fontWeight: 600 },
  },
  {
    key: "xl",
    sample: "Dense timeline header",
    style: { fontSize: "var(--hci-fontSize-xl)", fontWeight: 600 },
  },
  {
    key: "base",
    sample: "Primary UI copy for inspectors and panels.",
    style: { fontSize: "var(--hci-fontSize-base)" },
  },
  {
    key: "sm / mono",
    sample: "00:12:44.180  CH-A  -12.4 dB  LOCK",
    style: {
      fontSize: "var(--hci-fontSize-sm)",
      fontFamily: "var(--hci-font-mono)",
      fontVariantNumeric: "tabular-nums",
    },
  },
  {
    key: "xs label",
    sample: "MODE · EDIT · CHORD",
    style: {
      fontSize: "var(--hci-fontSize-xs)",
      letterSpacing: "var(--hci-letterSpacing-label)",
      textTransform: "uppercase" as const,
      color: "var(--hci-color-foreground-muted)",
    },
  },
];

const spacingKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

export function Tokens() {
  return (
    <div className="tokens-view">
      <section className="demo-section" id="color">
        <div className="demo-section-head">
          <Label>Tokens / Color</Label>
          <h2>Instrument palette</h2>
          <p>
            Pure black surfaces only — hierarchy comes from borders and signal
            color, not gray fills.
          </p>
        </div>
        {colorGroups.map((group) => (
          <div key={group.id} className="demo-section">
            <Label tone="muted">{group.title}</Label>
            <div className="swatch-grid">
              {group.entries.map(([name, value]) => (
                <div className="swatch" key={name}>
                  <div className="swatch-chip" style={{ background: value }} title={value} />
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
            Dense scale for instrument UIs. Mono carries timestamps, meters, and
            channel IDs.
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
          <p>Compact padding. Radius locked at zero.</p>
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

      <section className="demo-section" id="rules">
        <div className="demo-section-head">
          <Label>Constraints</Label>
          <h2>Non-negotiables</h2>
        </div>
        <div className="rules">
          <div className="rule">
            <h3>Sharp geometry</h3>
            <p>border-radius is always 0.</p>
          </div>
          <div className="rule">
            <h3>Pure black</h3>
            <p>No gray fills. No gradient backgrounds. Separate with borders.</p>
          </div>
          <div className="rule">
            <h3>Geist first</h3>
            <p>Sans + mono. Serif only for rare explicit exceptions.</p>
          </div>
          <div className="rule">
            <h3>Visible state</h3>
            <p>Focus, mode, and selection are explicit — never hover-only.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

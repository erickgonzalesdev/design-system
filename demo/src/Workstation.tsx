import { useEffect, useMemo, useState } from "react";
import { Button, Label, Panel } from "@hci/react";

const CHANNELS = [
  { id: "CH-A", name: "Radar In", level: 0.82, peak: -3.2, color: "var(--hci-color-data-1)" },
  { id: "CH-B", name: "Scope Mix", level: 0.64, peak: -6.1, color: "var(--hci-color-data-2)" },
  { id: "CH-C", name: "Telemetry", level: 0.41, peak: -12.4, color: "var(--hci-color-data-3)" },
  { id: "CH-D", name: "Cue Bus", level: 0.28, peak: -18.0, color: "var(--hci-color-data-4)" },
  { id: "CH-E", name: "Talkback", level: 0.55, peak: -9.7, color: "var(--hci-color-data-5)" },
  { id: "CH-F", name: "Master", level: 0.91, peak: -1.4, color: "var(--hci-color-data-6)" },
] as const;

const EVENTS = [
  { t: "00:00:04.120", code: "LOCK", detail: "CH-A carrier acquired", tone: "success" },
  { t: "00:00:09.440", code: "MODE", detail: "EDIT → TRANSPORT", tone: "info" },
  { t: "00:00:14.880", code: "WARN", detail: "CH-D noise floor rising", tone: "warning" },
  { t: "00:00:21.010", code: "MARK", detail: "Region B-12 captured", tone: "accent" },
  { t: "00:00:27.660", code: "ERR", detail: "CH-E dropframe recovered", tone: "error" },
  { t: "00:00:33.200", code: "LOCK", detail: "PPI sync stable", tone: "success" },
] as const;

const MODES = ["EDIT", "TRANSPORT", "SCOPE", "INSPECT"] as const;

type Mode = (typeof MODES)[number];

function toneColor(tone: string) {
  switch (tone) {
    case "success":
      return "var(--hci-color-status-success)";
    case "warning":
      return "var(--hci-color-status-warning)";
    case "error":
      return "var(--hci-color-status-error)";
    case "info":
      return "var(--hci-color-status-info)";
    default:
      return "var(--hci-color-accent-default)";
  }
}

function Waveform({ seed = 1 }: { seed?: number }) {
  const bars = useMemo(() => {
    return Array.from({ length: 96 }, (_, i) => {
      const n = Math.abs(Math.sin((i + seed) * 0.37) * Math.cos((i + seed) * 0.11));
      return 12 + n * 78;
    });
  }, [seed]);

  return (
    <div className="wave" aria-hidden>
      {bars.map((h, i) => (
        <span
          key={i}
          style={{
            height: `${h}%`,
            background:
              i % 17 === 0
                ? "var(--hci-color-accent-default)"
                : i % 5 === 0
                  ? "var(--hci-color-data-2)"
                  : "var(--hci-color-data-1)",
            opacity: i % 5 === 0 ? 1 : 0.75,
          }}
        />
      ))}
    </div>
  );
}

function ScopeCanvas({ armed }: { armed: boolean }) {
  return (
    <div className="scope-canvas">
      <div className="scope-grid" />
      <div className="scope-ring" />
      <div className="scope-cross" />
      <span className="scope-blip" style={{ top: "28%", left: "62%" }} />
      <span
        className="scope-blip"
        style={{ top: "58%", left: "34%", background: "var(--hci-color-data-2)" }}
      />
      <span
        className="scope-blip"
        style={{
          top: "42%",
          left: "48%",
          background: "var(--hci-color-accent-default)",
          animationDelay: "1.1s",
        }}
      />
      <div className="scope-hud">
        <Label tone="accent">PPI Scope</Label>
        <div className="mono-readout">RNG 12.0 · BRG 047.3 · {armed ? "ARMED" : "SAFE"}</div>
      </div>
    </div>
  );
}

export function Workstation() {
  const [mode, setMode] = useState<Mode>("EDIT");
  const [selected, setSelected] = useState("CH-A");
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [solo, setSolo] = useState<Record<string, boolean>>({});
  const [mute, setMute] = useState<Record<string, boolean>>({});
  const [captures, setCaptures] = useState(0);
  const [clock, setClock] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setClock((c) => c + 10), 100);
    return () => window.clearInterval(id);
  }, [playing]);

  const timecode = useMemo(() => {
    const total = 12440 + clock * 10;
    const h = String(Math.floor(total / 3600000)).padStart(2, "0");
    const m = String(Math.floor((total % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((total % 60000) / 1000)).padStart(2, "0");
    const f = String(Math.floor((total % 1000) / 10)).padStart(2, "0");
    return `${h}:${m}:${s}.${f}`;
  }, [clock]);

  const active = CHANNELS.find((c) => c.id === selected) ?? CHANNELS[0];

  return (
    <div className="workstation">
      <div className="ws-modes" role="tablist" aria-label="Workstation modes">
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            className={mode === m ? "is-active" : undefined}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
        <div className="ws-modes-spacer" />
        <span className="mono-readout">MODE · {mode}</span>
        <span className="mono-readout" style={{ color: "var(--hci-color-accent-default)" }}>
          {timecode}
        </span>
      </div>

      <div className="ws-grid">
        <Panel className="ws-transport" level={0} bordered>
          <div className="ws-panel-head">
            <Label>Transport</Label>
            <Label tone={playing ? "accent" : "muted"}>{playing ? "Run" : "Stop"}</Label>
          </div>
          <div className="transport-controls">
            <Button size="sm" variant={playing ? "accent" : "default"} onClick={() => setPlaying((p) => !p)}>
              {playing ? "Pause" : "Play"}
            </Button>
            <Button
              size="sm"
              onClick={() => {
                setPlaying(false);
                setClock(0);
              }}
            >
              Stop
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setClock((c) => Math.max(0, c - 25))}>
              −1s
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setClock((c) => c + 25)}>
              +1s
            </Button>
            <Button size="sm" variant={armed ? "accent" : "default"} onClick={() => setArmed((a) => !a)}>
              {armed ? "Disarm" : "Arm"}
            </Button>
            <Button
              size="sm"
              variant="accent"
              onClick={() => setCaptures((n) => n + 1)}
              disabled={!armed}
            >
              Capture
            </Button>
          </div>
          <div className="transport-meter">
            <div className="meter-track tall">
              <div className="meter-fill amber" style={{ width: `${playing ? 78 : 22}%` }} />
            </div>
            <div className="mono-readout">BUF 64 · SR 48k · FRAMES {String(captures).padStart(3, "0")}</div>
          </div>
        </Panel>

        <Panel className="ws-timeline" level={0} bordered>
          <div className="ws-panel-head">
            <Label>Timeline</Label>
            <Label tone="muted">Region B-12 · 6 tracks</Label>
          </div>
          <div className="ruler">
            {["00:00", "00:08", "00:16", "00:24", "00:32", "00:40"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="tracks">
            {CHANNELS.map((ch, idx) => {
              const isSel = selected === ch.id;
              return (
                <button
                  type="button"
                  key={ch.id}
                  className={`track ${isSel ? "is-selected" : ""}`}
                  onClick={() => setSelected(ch.id)}
                >
                  <div className="track-meta">
                    <span className="track-id" style={{ color: ch.color }}>
                      {ch.id}
                    </span>
                    <span className="track-name">{ch.name}</span>
                  </div>
                  <div className="track-lane">
                    <span
                      className="clip"
                      style={{
                        left: `${8 + idx * 6}%`,
                        width: `${28 + ((idx * 13) % 30)}%`,
                        background: ch.color,
                        opacity: mute[ch.id] ? 0.25 : solo[ch.id] || !Object.values(solo).some(Boolean) ? 0.85 : 0.35,
                      }}
                    />
                    {playing ? <span className="playhead" style={{ left: `${12 + (clock % 70)}%` }} /> : null}
                  </div>
                </button>
              );
            })}
          </div>
        </Panel>

        <Panel className="ws-wave" level={0} bordered>
          <div className="ws-panel-head">
            <Label>Waveform · {active.id}</Label>
            <Label tone="muted">{active.name}</Label>
          </div>
          <Waveform seed={selected.charCodeAt(3)} />
          <div className="wave-footer mono-readout">
            PEAK {active.peak.toFixed(1)} dB · RMS {(active.peak - 7.2).toFixed(1)} dB · LEN 00:00:40.00
          </div>
        </Panel>

        <Panel className="ws-scope" level={0} bordered>
          <ScopeCanvas armed={armed} />
        </Panel>

        <Panel className="ws-mixer" level={0} bordered>
          <div className="ws-panel-head">
            <Label>Channel Strip</Label>
            <Label tone="muted">{CHANNELS.length} buses</Label>
          </div>
          <div className="mixer">
            {CHANNELS.map((ch) => {
              const isSel = selected === ch.id;
              return (
                <div key={ch.id} className={`strip ${isSel ? "is-selected" : ""}`}>
                  <button type="button" className="strip-select" onClick={() => setSelected(ch.id)}>
                    <span style={{ color: ch.color }}>{ch.id}</span>
                    <span>{ch.name}</span>
                  </button>
                  <div className="v-meter">
                    <div className="v-meter-fill" style={{ height: `${ch.level * 100}%`, background: ch.color }} />
                  </div>
                  <div className="strip-actions">
                    <button
                      type="button"
                      className={solo[ch.id] ? "is-on accent" : undefined}
                      onClick={() => setSolo((s) => ({ ...s, [ch.id]: !s[ch.id] }))}
                    >
                      S
                    </button>
                    <button
                      type="button"
                      className={mute[ch.id] ? "is-on warn" : undefined}
                      onClick={() => setMute((m) => ({ ...m, [ch.id]: !m[ch.id] }))}
                    >
                      M
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel className="ws-inspector" level={0} bordered>
          <div className="ws-panel-head">
            <Label>Inspector</Label>
            <Label tone={armed ? "accent" : "muted"}>{armed ? "Armed" : "Safe"}</Label>
          </div>
          <div className="inspector-grid">
            <div>
              <Label tone="muted">Channel</Label>
              <div className="inspector-value">{active.id}</div>
            </div>
            <div>
              <Label tone="muted">Name</Label>
              <div className="inspector-value">{active.name}</div>
            </div>
            <div>
              <Label tone="muted">Gain</Label>
              <div className="meter-track">
                <div className="meter-fill amber" style={{ width: `${active.level * 100}%` }} />
              </div>
            </div>
            <div>
              <Label tone="muted">Noise floor</Label>
              <div className="meter-track">
                <div className="meter-fill cyan" style={{ width: "72%" }} />
              </div>
            </div>
            <div>
              <Label tone="muted">Lock</Label>
              <div className="meter-track">
                <div className="meter-fill green" style={{ width: "54%" }} />
              </div>
            </div>
            <div>
              <Label tone="muted">Focus ring</Label>
              <input className="hci-input" defaultValue="CHORD · SHIFT+CLICK" />
            </div>
          </div>
          <div className="status-pills">
            <span style={{ color: "var(--hci-color-status-success)" }}>● SUCCESS</span>
            <span style={{ color: "var(--hci-color-status-warning)" }}>● WARNING</span>
            <span style={{ color: "var(--hci-color-status-error)" }}>● ERROR</span>
            <span style={{ color: "var(--hci-color-status-info)" }}>● INFO</span>
          </div>
        </Panel>

        <Panel className="ws-events" level={0} bordered>
          <div className="ws-panel-head">
            <Label>Event Bus</Label>
            <Label tone="muted">Live</Label>
          </div>
          <div className="event-list">
            {EVENTS.map((ev) => (
              <div key={`${ev.t}-${ev.code}`} className="event-row">
                <span className="mono-readout">{ev.t}</span>
                <span className="event-code" style={{ color: toneColor(ev.tone) }}>
                  {ev.code}
                </span>
                <span>{ev.detail}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

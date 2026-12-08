import { useState } from "react";
import { Tokens } from "./Tokens";
import { Workstation } from "./Workstation";

type View = "workstation" | "tokens";

export function App() {
  const [view, setView] = useState<View>("workstation");

  return (
    <div className="demo-shell">
      <header className="demo-topbar">
        <div className="demo-brand">
          <span className="demo-brand-mark">HCI</span>
          <h1 className="demo-brand-title">Design System</h1>
        </div>
        <div className="view-switch" role="tablist" aria-label="Demo views">
          <button
            type="button"
            role="tab"
            aria-selected={view === "workstation"}
            className={view === "workstation" ? "is-active" : undefined}
            onClick={() => setView("workstation")}
          >
            Workstation
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "tokens"}
            className={view === "tokens" ? "is-active" : undefined}
            onClick={() => setView("tokens")}
          >
            Tokens
          </button>
        </div>
        <div className="demo-meta">
          <span>
            Ver <strong>0.1.0</strong>
          </span>
          <span>Radius 0</span>
          <span>Black</span>
          <span>
            Link <strong>Online</strong>
          </span>
        </div>
      </header>

      <main className="demo-stage">
        <div hidden={view !== "workstation"}>
          <Workstation />
        </div>
        <div hidden={view !== "tokens"}>
          <Tokens />
        </div>
      </main>

      <footer className="demo-status">
        <span>HCI · Shared visual language</span>
        <span>
          {view === "workstation"
            ? "Interactive console · transport · mixer · scope · inspector"
            : "Token reference · color · type · space · rules"}
        </span>
        <span>tokens/hci.tokens.json</span>
      </footer>
    </div>
  );
}

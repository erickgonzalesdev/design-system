"use client";

import { useState } from "react";
import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import { Input } from "@/registry/default/ui/input";
import { Label } from "@/registry/default/ui/label";
import { VizPanel } from "@/registry/default/blocks/viz-panel";

const colorGroups = [
  {
    title: "Surfaces",
    entries: [
      ["background", "#000000"],
      ["border", "#3D4650"],
      ["border-strong", "#6B7785"],
    ],
  },
  {
    title: "Ink",
    entries: [
      ["foreground", "#FFFFFF"],
      ["muted", "#A1A1A1"],
    ],
  },
  {
    title: "Signal",
    entries: [
      ["primary", "#FFFFFF"],
      ["destructive", "#FF3B30"],
      ["success", "#68FF21"],
      ["warning", "#FF7121"],
    ],
  },
  {
    title: "Data",
    entries: [
      ["chart-1", "#68FF21"],
      ["chart-2", "#3FD2FB"],
      ["chart-3", "#FFB801"],
      ["chart-4", "#FF3B30"],
      ["chart-5", "#FFFFFF"],
    ],
  },
] as const;

const nav = [
  { href: "#tokens", label: "Tokens" },
  { href: "#chrome", label: "Controls" },
  { href: "#viz", label: "Viz" },
  { href: "#rules", label: "Rules" },
] as const;

export function App() {
  const [active, setActive] = useState("#tokens");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-12 w-full max-w-3xl items-center justify-between gap-4 px-6">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-medium tracking-tight text-foreground">
              HCI
            </span>
            <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              Demo
            </span>
          </div>
          <nav className="flex flex-wrap gap-1">
            {nav.map((item) => (
              <button
                key={item.href}
                type="button"
                className={
                  active === item.href
                    ? "px-2 py-2 font-mono text-xs uppercase tracking-label text-foreground"
                    : "px-2 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground hover:text-foreground"
                }
                onClick={() => {
                  setActive(item.href);
                  document
                    .querySelector(item.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-6 py-16">
        <section className="flex flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Demo
          </p>
          <h1 className="max-w-xl text-4xl font-normal tracking-tight text-foreground">
            HCI design system
          </h1>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Pure black, radius 0, Geist. Minimal and text-first — type leads;
            borders and color stay quiet.
          </p>
        </section>

        <section id="tokens" className="scroll-mt-20 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label variant="muted">Tokens</Label>
            <h2 className="text-2xl font-normal">Semantic palette</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {colorGroups.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <h3 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
                  {group.title}
                </h3>
                <div className="flex flex-col gap-2">
                  {group.entries.map(([name, value]) => (
                    <div key={name} className="flex items-center gap-3">
                      <span
                        className="size-4 shrink-0"
                        style={{ background: value }}
                        aria-hidden
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-mono text-xs tracking-button">
                          {name}
                        </div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="chrome" className="scroll-mt-20 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label variant="muted">Controls</Label>
            <h2 className="text-2xl font-normal">Registry atoms</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Default</Button>
            <Button size="sm" variant="primary">
              Primary
            </Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
            <Button size="sm" variant="destructive">
              Destroy
            </Button>
          </div>
          <div className="flex max-w-sm flex-col gap-3">
            <div className="flex flex-col gap-1">
              <Label htmlFor="channel">Channel</Label>
              <Input id="channel" defaultValue="CH-A · -12.4 dB" />
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge>Idle</Badge>
              <Badge variant="success">Lock</Badge>
              <Badge variant="warning">Warn</Badge>
              <Badge variant="destructive">Fault</Badge>
            </div>
          </div>
        </section>

        <section id="viz" className="scroll-mt-20 flex flex-col gap-4">
          <Label variant="muted">Visualization</Label>
          <h2 className="text-2xl font-normal">Charts & instrument data</h2>
          <VizPanel />
        </section>

        <section id="rules" className="scroll-mt-20 flex flex-col gap-4 pb-12">
          <Label variant="muted">Rules</Label>
          <ul className="flex flex-col gap-2 font-mono text-xs uppercase tracking-button text-muted-foreground">
            {[
              "Backgrounds stay #000000 — no gray fills",
              "Border-radius is always 0",
              "No decorative gradients",
              "Geist sans + Geist Mono",
              "Prefer type and whitespace over boxes and accent markers",
              "Chart marks are squares — never circles",
              "Thick filled marks: dim fill + full outline",
            ].map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

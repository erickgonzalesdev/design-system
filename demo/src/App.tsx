"use client";

import { useState } from "react";
import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card";
import { Input } from "@/registry/default/ui/input";
import { Label } from "@/registry/default/ui/label";
import { Separator } from "@/registry/default/ui/separator";
import { VizPanel } from "@/registry/default/blocks/viz-panel";

const colorGroups = [
  {
    title: "Surfaces",
    entries: [
      ["background", "#000000"],
      ["card", "#000000"],
      ["border", "#3D4650"],
      ["border-strong", "#6B7785"],
    ],
  },
  {
    title: "Ink",
    entries: [
      ["foreground", "#FFFFFF"],
      ["body", "#A1A1A1"],
      ["muted", "#A1A1A1"],
    ],
  },
  {
    title: "Signal",
    entries: [
      ["primary", "#3FD2FB"],
      ["primary-strong", "#68FF21"],
      ["destructive", "#FF1744"],
      ["success", "#68FF21"],
      ["warning", "#FF7121"],
      ["info", "#3FD2FB"],
    ],
  },
  {
    title: "Data",
    entries: [
      ["chart-1", "#68FF21"],
      ["chart-2", "#3FD2FB"],
      ["chart-3", "#FFB801"],
      ["chart-4", "#FF7121"],
      ["chart-5", "#F365FF"],
    ],
  },
] as const;

const nav = [
  { href: "#tokens", label: "Tokens" },
  { href: "#chrome", label: "Chrome" },
  { href: "#strip", label: "Strip" },
  { href: "#viz", label: "Viz" },
  { href: "#rules", label: "Rules" },
] as const;

export function App() {
  const [active, setActive] = useState("#tokens");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-2">
            <span className="size-2.5 bg-chart-2" aria-hidden />
            <span className="text-xs font-semibold uppercase tracking-brand text-foreground">
              HCI
            </span>
            <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              Demo
            </span>
          </div>
          <nav className="flex flex-wrap gap-1">
            {nav.map((item) => (
              <Button
                key={item.href}
                size="sm"
                variant={active === item.href ? "primary" : "ghost"}
                onClick={() => {
                  setActive(item.href);
                  document
                    .querySelector(item.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-12">
        <section className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline">Plasticity-matched accents</Badge>
          <h1 className="max-w-2xl font-sans text-4xl font-normal tracking-tight text-foreground">
            HCI design system
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground">
            Pure black, radius 0, Geist — cyan CTAs and lime / magenta / orange
            swatches matched to plasticity.xyz.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="outline">#000 canvas</Badge>
            <Badge variant="primary">#3FD2FB</Badge>
            <Badge variant="success">#68FF21</Badge>
          </div>
        </section>

        <section id="tokens" className="scroll-mt-20 flex flex-col gap-4">
          <Label variant="signal">01 · Tokens</Label>
          <h2 className="text-2xl font-normal">Semantic palette</h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {colorGroups.map((group) => (
              <Card key={group.title}>
                <CardHeader>
                  <CardTitle className="text-xs uppercase tracking-label">
                    {group.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  {group.entries.map(([name, value]) => (
                    <div key={name} className="flex items-center gap-3">
                      <span
                        className="size-7 shrink-0 border border-border"
                        style={{ background: value }}
                        aria-hidden
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-mono text-xs uppercase tracking-button">
                          {name}
                        </div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {value}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="chrome" className="scroll-mt-20 flex flex-col gap-4">
          <Label variant="signal">02 · Chrome</Label>
          <h2 className="text-2xl font-normal">Registry atoms</h2>
          <div className="grid gap-3 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-xs uppercase tracking-label">
                  Buttons
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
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
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-xs uppercase tracking-label">
                  Field
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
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
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="strip" className="scroll-mt-20 flex flex-col gap-4">
          <Label variant="signal">03 · Strip</Label>
          <Card>
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-label">
                Demo strip
              </CardTitle>
              <CardDescription>Arm / mode / capture</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button size="sm" variant="primary">
                Hold
              </Button>
              <Button size="sm" variant="secondary">
                Stream
              </Button>
              <Separator orientation="vertical" className="h-7" />
              <Button size="sm" variant="primary">
                Arm
              </Button>
            </CardContent>
          </Card>
        </section>

        <section id="viz" className="scroll-mt-20 flex flex-col gap-4">
          <Label variant="signal">04 · Visualization</Label>
          <h2 className="text-2xl font-normal">Charts & instrument data</h2>
          <VizPanel />
        </section>

        <section id="rules" className="scroll-mt-20 flex flex-col gap-4 pb-12">
          <Label variant="signal">05 · Rules</Label>
          <Card>
            <CardContent className="grid gap-3 pt-4 sm:grid-cols-2">
              {[
                "Backgrounds stay #000000 — no gray fills",
                "Border-radius is always 0",
                "No decorative gradients",
                "Geist sans + Geist Mono",
                "Plasticity accents: lime / cyan / magenta / orange / amber",
                "Chart marks are squares — never circles",
              ].map((rule) => (
                <div
                  key={rule}
                  className="border border-border px-3 py-2 font-mono text-xs uppercase tracking-button text-muted-foreground"
                >
                  {rule}
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}

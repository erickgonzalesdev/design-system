import { useState } from "react";
import { DemoStrip } from "@/registry/default/blocks/demo-strip";
import { VizPanel } from "@/registry/default/blocks/viz-panel";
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
      ["foreground", "#E6E9ED"],
      ["body", "#B0B8C1"],
      ["muted", "#7A8490"],
    ],
  },
  {
    title: "Signal",
    entries: [
      ["primary", "#FFB000"],
      ["primary-strong", "#FF6A00"],
      ["destructive", "#FF1744"],
      ["success", "#00E676"],
      ["warning", "#FFD600"],
      ["info", "#00B0FF"],
    ],
  },
] as const;

const nav = [
  { href: "#install", label: "Install" },
  { href: "#tokens", label: "Tokens" },
  { href: "#chrome", label: "Chrome" },
  { href: "#strip", label: "Strip" },
  { href: "#viz", label: "Viz" },
  { href: "#rules", label: "Rules" },
] as const;

export function Gallery({ registryBase }: { registryBase: string }) {
  const [active, setActive] = useState("#install");
  const registryNs = `${registryBase.replace(/\/$/, "")}/r/{name}.json`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="font-sans text-sm font-semibold uppercase tracking-brand text-primary">
              HCI
            </span>
            <Separator orientation="vertical" className="h-4" />
            <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              Live · Astro · Cloudflare Pages
            </span>
          </div>
          <nav className="flex flex-wrap gap-1" aria-label="Sections">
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

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8">
        <section className="flex flex-col gap-3">
          <Label variant="signal">Design system</Label>
          <h1 className="max-w-2xl font-sans text-3xl font-semibold tracking-tight text-foreground">
            HCI live gallery
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Pure black, radius 0, Geist, amber signal — shipped as a static
            Astro site for Cloudflare Pages. Browse tokens, chrome, blocks, and
            visualization atoms; install from the hosted{" "}
            <code className="font-mono text-xs text-primary">/r</code> registry.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Badge variant="signal">radius 0</Badge>
            <Badge variant="outline">Astro static</Badge>
            <Badge variant="outline">Cloudflare Pages</Badge>
            <Badge variant="primary">#FFB000</Badge>
          </div>
        </section>

        <section id="install" className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-col gap-1">
            <Label variant="signal">00 · Install</Label>
            <h2 className="font-sans text-lg font-semibold">
              Hosted shadcn registry
            </h2>
            <p className="text-xs text-muted-foreground">
              Point components.json at this origin, then add theme + atoms.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-xs uppercase tracking-label">
                components.json
              </CardTitle>
              <CardDescription>
                Registry namespace for this deployment
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <pre className="overflow-x-auto border border-border bg-background p-3 font-mono text-xs text-foreground">
{`{
  "registries": {
    "@hci": "${registryNs}"
  }
}`}
              </pre>
              <pre className="overflow-x-auto border border-border bg-background p-3 font-mono text-xs text-muted-foreground">
{`npx shadcn@latest add @hci/theme
npx shadcn@latest add @hci/button @hci/sparkline @hci/viz-panel`}
              </pre>
              <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
                Catalog → {registryBase.replace(/\/$/, "")}/r/registry.json
              </p>
            </CardContent>
          </Card>
        </section>

        <section id="tokens" className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-col gap-1">
            <Label variant="signal">01 · Tokens</Label>
            <h2 className="font-sans text-lg font-semibold">Semantic palette</h2>
            <p className="text-xs text-muted-foreground">
              Mapped to shadcn CSS variables (`--background`, `--primary`, …).
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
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

        <section id="chrome" className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-col gap-1">
            <Label variant="signal">02 · Chrome</Label>
            <h2 className="font-sans text-lg font-semibold">Registry atoms</h2>
            <CardDescription>
              Install via `npx shadcn@latest add` from the HCI registry.
            </CardDescription>
          </div>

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
                <Button size="sm" variant="ghost">
                  Ghost
                </Button>
                <Button size="sm" variant="destructive">
                  Destroy
                </Button>
                <Button size="sm" variant="primary" disabled>
                  Disabled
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

        <section id="strip" className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-col gap-1">
            <Label variant="signal">03 · Block</Label>
            <h2 className="font-sans text-lg font-semibold">Demo strip</h2>
            <p className="text-xs text-muted-foreground">
              Composed block from button + badge + card + label.
            </p>
          </div>
          <DemoStrip />
        </section>

        <section id="viz" className="flex flex-col gap-4 scroll-mt-20">
          <div className="flex flex-col gap-1">
            <Label variant="signal">04 · Visualization</Label>
            <h2 className="font-sans text-lg font-semibold">
              Charts & instrument data
            </h2>
            <p className="text-xs text-muted-foreground">
              Square marks, butt caps, miter joins — series via `--chart-*`.
            </p>
          </div>
          <VizPanel />
        </section>

        <section id="rules" className="flex flex-col gap-4 scroll-mt-20 pb-16">
          <div className="flex flex-col gap-1">
            <Label variant="signal">05 · Rules</Label>
            <h2 className="font-sans text-lg font-semibold">Non-negotiables</h2>
          </div>
          <Card>
            <CardContent className="grid gap-3 pt-4 sm:grid-cols-2">
              {[
                "Backgrounds stay #000000 — no gray fills",
                "Border-radius is always 0",
                "No decorative gradients",
                "Geist sans + Geist Mono; Instrument Serif almost never",
                "Separate regions with borders and amber signal",
                "Edit DESIGN.md / tokens, then regenerate",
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

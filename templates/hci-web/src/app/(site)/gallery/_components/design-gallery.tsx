"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { VizPanel } from "@/components/viz-panel";
import { cn } from "@/lib/utils";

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
      ["success", "#FFD600"],
      ["warning", "#FF6A00"],
      ["info", "#E6E9ED"],
    ],
  },
  {
    title: "Data",
    entries: [
      ["chart-1", "#FFFFFF"],
      ["chart-2", "#FF6A00"],
      ["chart-3", "#FFB000"],
      ["chart-4", "#FF1744"],
      ["chart-5", "#FFD600"],
    ],
  },
] as const;

const nav = [
  { href: "#install", label: "Install" },
  { href: "#tokens", label: "Tokens" },
  { href: "#chrome", label: "Chrome" },
  { href: "#viz", label: "Viz" },
  { href: "#surfaces", label: "App" },
  { href: "#rules", label: "Rules" },
] as const;

export function DesignGallery({ registryBase }: { registryBase: string }) {
  const [active, setActive] = useState("#install");
  const origin = registryBase.replace(/\/$/, "");
  const registryNs = `${origin}/r/{name}.json`;
  const [armed, setArmed] = useState(false);
  const [mode, setMode] = useState<"hold" | "stream">("hold");
  const [captures, setCaptures] = useState(0);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap gap-1 border border-border p-1">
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
      </div>

      <section className="flex flex-col gap-3">
        <Label variant="signal">Live visual demo</Label>
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          HCI design system on Next.js
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          This page is the template itself — same Next.js app, same atoms,
          same viz — hosted on Cloudflare so registry and UI changes show up
          live. Pure black, radius 0, Geist, amber signal.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge variant="signal">radius 0</Badge>
          <Badge variant="outline">Next.js</Badge>
          <Badge variant="outline">Cloudflare</Badge>
          <Badge variant="primary">#FFB000</Badge>
        </div>
      </section>

      <section id="install" className="flex scroll-mt-20 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label variant="signal">00 · Install</Label>
          <h2 className="text-lg font-semibold">Hosted shadcn registry</h2>
          <p className="text-xs text-muted-foreground">
            This deployment also serves `/r/*.json` for `npx shadcn add`.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-xs uppercase tracking-label">
              components.json
            </CardTitle>
            <CardDescription>Registry namespace for this host</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <pre className="overflow-x-auto border border-border p-3 font-mono text-xs text-foreground">
{`{
  "registries": {
    "@hci": "${registryNs}"
  }
}`}
            </pre>
            <pre className="overflow-x-auto border border-border p-3 font-mono text-xs text-muted-foreground">
{`npx shadcn@latest add @hci/theme
npx shadcn@latest add @hci/button @hci/sparkline @hci/viz-panel`}
            </pre>
            <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
              Catalog → {origin}/r/registry.json
            </p>
          </CardContent>
        </Card>
      </section>

      <section id="tokens" className="flex scroll-mt-20 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label variant="signal">01 · Tokens</Label>
          <h2 className="text-lg font-semibold">Semantic palette</h2>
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

      <section id="chrome" className="flex scroll-mt-20 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label variant="signal">02 · Chrome</Label>
          <h2 className="text-lg font-semibold">Registry atoms</h2>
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
                <Label htmlFor="gallery-channel">Channel</Label>
                <Input id="gallery-channel" defaultValue="CH-A · -12.4 dB" />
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

        <Card>
          <CardHeader>
            <CardTitle className="text-xs uppercase tracking-label">
              Demo strip
            </CardTitle>
            <CardDescription>
              Interactive workstation strip — arm / mode / capture
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={mode === "hold" ? "primary" : "secondary"}
                onClick={() => setMode("hold")}
              >
                Hold
              </Button>
              <Button
                size="sm"
                variant={mode === "stream" ? "primary" : "secondary"}
                onClick={() => setMode("stream")}
              >
                Stream
              </Button>
              <Separator orientation="vertical" className="h-7" />
              <Button
                size="sm"
                variant={armed ? "destructive" : "primary"}
                onClick={() => setArmed((v) => !v)}
              >
                {armed ? "Disarm" : "Arm"}
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={!armed}
                onClick={() => setCaptures((n) => n + 1)}
              >
                Capture
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-xs uppercase tracking-button text-muted-foreground">
              <span>Mode · {mode}</span>
              <span>Armed · {armed ? "yes" : "no"}</span>
              <span>Captures · {captures}</span>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="viz" className="flex scroll-mt-20 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label variant="signal">03 · Visualization</Label>
          <h2 className="text-lg font-semibold">Charts & instrument data</h2>
          <p className="text-xs text-muted-foreground">
            Hairline series strokes, small square marks, butt caps / miter
            joins — white / orange / amber / red / yellow via `--chart-*`
            (no green, teal, or magenta).
          </p>
        </div>
        <VizPanel />
      </section>

      <section id="surfaces" className="flex scroll-mt-20 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label variant="signal">04 · App surfaces</Label>
          <h2 className="text-lg font-semibold">Same Next.js template</h2>
          <p className="text-xs text-muted-foreground">
            Jump into the product routes this live demo is built from.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              title: "Marketing / product",
              href: "/",
              body: "Public landing on HCI chrome.",
            },
            {
              title: "Workspace",
              href: "/workspace",
              body: "Signed-in product home (sample auth available).",
            },
            {
              title: "Console",
              href: "/console",
              body: "Dense ops panel with the same viz atoms.",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col gap-2 border border-border p-4 transition-colors hover:border-muted-foreground"
            >
              <h3 className="text-sm font-semibold uppercase tracking-label text-foreground">
                {item.title}
              </h3>
              <p className="text-xs text-muted-foreground">{item.body}</p>
              <span
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "mt-auto w-fit",
                )}
              >
                Open
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="rules" className="flex scroll-mt-20 flex-col gap-4 pb-8">
        <div className="flex flex-col gap-1">
          <Label variant="signal">05 · Rules</Label>
          <h2 className="text-lg font-semibold">Non-negotiables</h2>
        </div>
        <Card>
          <CardContent className="grid gap-3 pt-4 sm:grid-cols-2">
            {[
              "Backgrounds stay #000000 — no gray fills",
              "Border-radius is always 0",
              "No decorative gradients",
              "Geist sans + Geist Mono; Instrument Serif almost never",
              "Separate regions with borders and amber signal",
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
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { VizPanel } from "@/components/viz-panel";
import {
  ColorSwatch,
  PageFrame,
  SectionRule,
  SquareBullet,
  SwatchTab,
  TagBox,
  type InstrumentTone,
} from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";

const colorGroups: {
  title: string;
  tone: InstrumentTone;
  entries: readonly (readonly [string, string])[];
}[] = [
  {
    title: "Surfaces",
    tone: "white",
    entries: [
      ["background", "#000000"],
      ["card", "#000000"],
      ["border", "#3D4650"],
      ["border-strong", "#6B7785"],
    ],
  },
  {
    title: "Ink",
    tone: "ink",
    entries: [
      ["foreground", "#E6E9ED"],
      ["body", "#B0B8C1"],
      ["muted", "#7A8490"],
    ],
  },
  {
    title: "Signal",
    tone: "amber",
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
    tone: "orange",
    entries: [
      ["chart-1", "#FFFFFF"],
      ["chart-2", "#FF6A00"],
      ["chart-3", "#FFB000"],
      ["chart-4", "#FF1744"],
      ["chart-5", "#FFD600"],
    ],
  },
];

const nav = [
  { href: "#install", label: "Install", tone: "white" },
  { href: "#tokens", label: "Tokens", tone: "orange" },
  { href: "#chrome", label: "Chrome", tone: "amber" },
  { href: "#viz", label: "Viz", tone: "red" },
  { href: "#surfaces", label: "App", tone: "yellow" },
  { href: "#rules", label: "Rules", tone: "ink" },
] as const;

export function DesignGallery({ registryBase }: { registryBase: string }) {
  const [active, setActive] = useState("#install");
  const origin = registryBase.replace(/\/$/, "");
  const registryNs = `${origin}/r/{name}.json`;
  const [armed, setArmed] = useState(false);
  const [mode, setMode] = useState<"hold" | "stream">("hold");
  const [captures, setCaptures] = useState(0);

  return (
    <PageFrame className="flex flex-col">
      <div className="flex flex-wrap border-b border-border">
        {nav.map((item) => (
          <SwatchTab
            key={item.href}
            tone={item.tone}
            active={active === item.href}
            onClick={() => {
              setActive(item.href);
              document
                .querySelector(item.href)
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {item.label}
          </SwatchTab>
        ))}
      </div>

      <section className="flex flex-col items-center gap-6 px-6 py-16 text-center md:px-12 md:py-24">
        <TagBox tone="amber">Live visual demo</TagBox>
        <h1 className="max-w-3xl text-4xl font-normal tracking-tight text-foreground md:text-5xl md:leading-tight">
          HCI design system on Next.js
        </h1>
        <p className="max-w-xl text-sm text-muted-foreground md:text-base">
          The template representing itself — same atoms, same viz, hosted on
          Cloudflare. Pure black, radius 0, Geist, amber signal. Chrome
          language inspired by Plasticity: swatch tabs, tag boxes, hairline
          frame.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link
            href="#viz"
            className={cn(buttonVariants({ variant: "primary" }), "gap-2")}
          >
            Open viz
            <span aria-hidden>›</span>
          </Link>
          <Link
            href="#install"
            className={cn(buttonVariants({ variant: "secondary" }), "gap-2")}
          >
            Install registry
            <span aria-hidden>›</span>
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          <Badge variant="outline">radius 0</Badge>
          <Badge variant="outline">Next.js</Badge>
          <Badge variant="outline">Cloudflare</Badge>
          <Badge variant="primary">#FFB000</Badge>
        </div>
      </section>

      <SectionRule tone="orange" />

      <section
        id="install"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-12"
      >
        <div className="flex flex-col items-start gap-3">
          <TagBox tone="white">00 · Install</TagBox>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Hosted shadcn registry
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            This deployment also serves `/r/*.json` for `npx shadcn add`.
          </p>
        </div>
        <div className="border border-border">
          <div
            className="border-b border-border bg-primary px-4 py-2 font-mono text-xs font-medium uppercase tracking-label text-primary-foreground"
            aria-hidden
          >
            Components.json
          </div>
          <div className="px-4 pt-3">
            <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
              Registry namespace for this host
            </p>
          </div>
          <div className="flex flex-col gap-3 p-4">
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
          </div>
        </div>
      </section>

      <SectionRule tone="amber" />

      <section
        id="tokens"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-12"
      >
        <div className="flex flex-col items-start gap-3">
          <TagBox tone="orange">01 · Tokens</TagBox>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Semantic palette
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Amber instrument board only — white, orange, amber, red, yellow.
            No green, teal, or magenta.
          </p>
        </div>
        <div className="grid gap-0 border border-border md:grid-cols-2 lg:grid-cols-4">
          {colorGroups.map((group, i) => (
            <div
              key={group.title}
              className={cn(
                "flex flex-col border-border",
                i > 0 && "border-t md:border-t-0 md:border-l",
              )}
            >
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <ColorSwatch tone={group.tone} />
                <span className="font-mono text-xs uppercase tracking-label text-foreground">
                  {group.title}
                </span>
              </div>
              <div className="flex flex-col gap-2 p-4">
                {group.entries.map(([name, value]) => (
                  <div key={name} className="flex items-center gap-3">
                    <span
                      className="size-6 shrink-0 border border-border"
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
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionRule tone="red" />

      <section
        id="chrome"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-12"
      >
        <div className="flex flex-col items-start gap-3">
          <TagBox tone="amber">02 · Chrome</TagBox>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Registry atoms
          </h2>
        </div>
        <div className="grid gap-0 border border-border lg:grid-cols-2">
          <div className="border-b border-border lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <ColorSwatch tone="amber" />
              <span className="font-mono text-xs uppercase tracking-label text-foreground">
                Buttons
              </span>
            </div>
            <div className="flex flex-wrap gap-2 p-4">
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
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <ColorSwatch tone="orange" />
              <span className="font-mono text-xs uppercase tracking-label text-foreground">
                Field
              </span>
            </div>
            <div className="flex flex-col gap-3 p-4">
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
            </div>
          </div>
        </div>

        <Card>
          <div className="flex items-center gap-2 border-b border-border px-4 py-2">
            <ColorSwatch tone="yellow" />
            <span className="font-mono text-xs uppercase tracking-label text-foreground">
              Demo strip
            </span>
          </div>
          <CardHeader>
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

      <SectionRule tone="yellow" />

      <section
        id="viz"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-12"
      >
        <div className="flex flex-col items-start gap-3">
          <TagBox tone="red">03 · Visualization</TagBox>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Charts & instrument data
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Hairline series strokes, small square marks, butt caps / miter
            joins — white / orange / amber / red / yellow via `--chart-*`.
          </p>
        </div>
        <VizPanel />
      </section>

      <SectionRule tone="white" />

      <section
        id="surfaces"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-12"
      >
        <div className="flex flex-col items-start gap-3">
          <TagBox tone="yellow">04 · App surfaces</TagBox>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Same Next.js template
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Jump into the product routes this live demo is built from.
          </p>
        </div>
        <div className="grid gap-0 border border-border md:grid-cols-3">
          {(
            [
              {
                title: "Marketing / product",
                href: "/",
                body: "Public landing on HCI chrome.",
                tone: "amber",
              },
              {
                title: "Workspace",
                href: "/workspace",
                body: "Signed-in product home (sample auth available).",
                tone: "orange",
              },
              {
                title: "Console",
                href: "/console",
                body: "Dense ops panel with the same viz atoms.",
                tone: "red",
              },
            ] as const
          ).map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col gap-3 p-5 transition-colors hover:border-muted-foreground",
                i > 0 && "border-t border-border md:border-t-0 md:border-l",
              )}
            >
              <div className="flex items-center gap-2">
                <ColorSwatch tone={item.tone} />
                <h3 className="text-sm font-medium uppercase tracking-label text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">{item.body}</p>
              <span
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "mt-auto w-fit gap-1",
                )}
              >
                Open <span aria-hidden>›</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SectionRule tone="ink" />

      <section
        id="rules"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 pb-16 md:px-12"
      >
        <div className="flex flex-col items-start gap-3">
          <TagBox tone="ink">05 · Rules</TagBox>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Non-negotiables
          </h2>
        </div>
        <ul className="grid gap-3 border border-border p-4 sm:grid-cols-2">
          {(
            [
              ["Backgrounds stay #000000 — no gray fills", "white"],
              ["Border-radius is always 0", "orange"],
              ["No decorative gradients", "amber"],
              ["Geist sans + Geist Mono; Instrument Serif almost never", "red"],
              ["Separate regions with hairlines + amber signal", "yellow"],
              ["Chart marks are squares — never circles", "ink"],
              ["No green / teal / magenta in data series", "white"],
              ["Swatch tabs + tag boxes for wayfinding chrome", "amber"],
            ] as const
          ).map(([rule, tone]) => (
            <SquareBullet key={rule} tone={tone}>
              {rule}
            </SquareBullet>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}

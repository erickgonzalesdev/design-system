"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VizPanel } from "@/components/viz-panel";
import {
  Eyebrow,
  PageFrame,
  SectionRule,
  TextItem,
  TextNav,
} from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";

const colorGroups: {
  title: string;
  entries: readonly (readonly [string, string])[];
}[] = [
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
];

const nav = [
  { href: "#install", label: "Install" },
  { href: "#tokens", label: "Tokens" },
  { href: "#chrome", label: "Controls" },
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
    <PageFrame className="flex flex-col">
      <nav
        className="flex flex-wrap gap-1 border-b border-border px-6 py-2 md:px-0"
        aria-label="Gallery sections"
      >
        {nav.map((item) => (
          <TextNav
            key={item.href}
            active={active === item.href}
            onClick={() => {
              setActive(item.href);
              document
                .querySelector(item.href)
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {item.label}
          </TextNav>
        ))}
      </nav>

      <section className="flex flex-col gap-5 px-6 py-16 md:px-0 md:py-24">
        <Eyebrow>Live demo</Eyebrow>
        <h1 className="max-w-2xl text-4xl font-normal tracking-tight text-foreground md:text-5xl md:leading-tight">
          HCI design system
        </h1>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
          The template representing itself — same atoms, same viz, hosted on
          Cloudflare. Pure black, radius 0, Geist. Minimal and text-first.
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link href="#viz" className={cn(buttonVariants({ variant: "primary" }))}>
            Open viz
          </Link>
          <Link
            href="#install"
            className={cn(buttonVariants({ variant: "ghost" }))}
          >
            Install registry
          </Link>
        </div>
      </section>

      <SectionRule />

      <section
        id="install"
        className="flex scroll-mt-20 flex-col gap-5 px-6 py-12 md:px-0"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>Install</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Hosted shadcn registry
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            This deployment also serves `/r/*.json` for `npx shadcn add`.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <pre className="overflow-x-auto bg-background py-3 font-mono text-xs text-foreground">
{`{
  "registries": {
    "@hci": "${registryNs}"
  }
}`}
          </pre>
          <pre className="overflow-x-auto py-1 font-mono text-xs text-muted-foreground">
{`npx shadcn@latest add @hci/theme
npx shadcn@latest add @hci/button @hci/sparkline @hci/viz-panel`}
          </pre>
          <p className="font-mono text-xs text-muted-foreground">
            Catalog → {origin}/r/registry.json
          </p>
        </div>
      </section>

      <SectionRule />

      <section
        id="tokens"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-0"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>Tokens</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Semantic palette
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            White signal for CTAs. Categorical series: lime / cyan / amber /
            red / white. Intensity scales use green → amber → red.
          </p>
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
                      <div className="truncate font-mono text-xs tracking-button text-foreground">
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

      <SectionRule />

      <section
        id="chrome"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-0"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>Controls</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Registry atoms
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              Buttons
            </h3>
            <div className="flex flex-wrap gap-2">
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

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              Field
            </h3>
            <div className="flex max-w-sm flex-col gap-3">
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

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              Demo strip
            </h3>
            <p className="text-sm text-muted-foreground">
              Interactive workstation strip — arm / mode / capture
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant={mode === "hold" ? "primary" : "ghost"}
                onClick={() => setMode("hold")}
              >
                Hold
              </Button>
              <Button
                size="sm"
                variant={mode === "stream" ? "primary" : "ghost"}
                onClick={() => setMode("stream")}
              >
                Stream
              </Button>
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
            <p className="font-mono text-xs text-muted-foreground">
              Mode · {mode} · Armed · {armed ? "yes" : "no"} · Captures ·{" "}
              {captures}
            </p>
          </div>
        </div>
      </section>

      <SectionRule />

      <section
        id="viz"
        className="flex scroll-mt-20 flex-col gap-5 px-6 py-12 md:px-0"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>Visualization</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Charts & instrument data
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Hairline strokes; thick squares use dim fill + outline; butt caps / miter
            joins. Color lives in the series — not the chrome around them.
          </p>
        </div>
        <VizPanel />
      </section>

      <SectionRule />

      <section
        id="surfaces"
        className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-0"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>App</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Same Next.js template
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Jump into the product routes this live demo is built from.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {(
            [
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
            ] as const
          ).map((item) => (
            <Link key={item.href} href={item.href} className="group flex flex-col gap-1">
              <h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-muted-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <SectionRule />

      <section
        id="rules"
        className="flex scroll-mt-20 flex-col gap-5 px-6 py-12 pb-16 md:px-0"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>Rules</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Non-negotiables
          </h2>
        </div>
        <ul className="flex flex-col gap-2">
          {[
            "Backgrounds stay #000000 — no gray fills",
            "Border-radius is always 0",
            "No decorative gradients",
            "Geist sans + Geist Mono; Instrument Serif almost never",
            "Prefer type and whitespace over boxes, icons, and accent markers",
            "Chart marks are squares — never circles",
            "Thick filled marks: dim fill + full outline",
            "White primary CTAs; color reserved for data and status",
          ].map((rule) => (
            <TextItem key={rule}>{rule}</TextItem>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}

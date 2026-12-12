"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { VizPanel } from "@/components/viz-panel";
import {
  Eyebrow,
  PageFrame,
  SectionRule,
  TextItem,
  TextNav,
} from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";
import { GalleryControls } from "./gallery-controls";
import { GalleryFontToggle } from "./gallery-font-toggle";
import {
  appSurfaces,
  colorGroups,
  galleryNav,
  galleryRules,
} from "./gallery-data";
import { galleryBlocks, galleryUiAtoms } from "./gallery-inventory";

export function DesignGallery({ registryBase }: { registryBase: string }) {
  const [active, setActive] = useState("#install");
  const origin = registryBase.replace(/\/$/, "");
  const registryNs = `${origin}/r/{name}.json`;

  return (
    <PageFrame className="flex flex-col">
      <nav
        className="flex flex-wrap gap-1 border-b border-border px-6 py-2 md:px-0"
        aria-label="Gallery sections"
      >
        {galleryNav.map((item) => (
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
npx shadcn@latest add @hci/button @hci/tabs @hci/dialog @hci/table @hci/viz-panel`}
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
            White signal for CTAs. Plasticity data series: lime / cyan / amber /
            red / magenta. Intensity scales use green → amber → red. Warning
            keeps Plasticity orange.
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

      <GalleryFontToggle />

      <SectionRule />

      <GalleryControls />

      <SectionRule />

      <section
        id="viz"
        className="flex scroll-mt-20 flex-col gap-5 px-6 py-12 md:px-0"
        data-demo-atom="viz-panel"
      >
        <div className="flex flex-col gap-2">
          <Eyebrow>Visualization</Eyebrow>
          <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
            Charts & instrument data
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
            Block `viz-panel` covers sparkline, meter, bar-chart, line-chart,
            timeline, and heat-strip — hairline strokes; thick squares use dim
            fill + outline. Color lives in the series.
          </p>
          <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Coverage · {galleryUiAtoms.length} atoms · {galleryBlocks.length}{" "}
            blocks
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
          {appSurfaces.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col gap-1"
            >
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
          {galleryRules.map((rule) => (
            <TextItem key={rule}>{rule}</TextItem>
          ))}
        </ul>
      </section>
    </PageFrame>
  );
}

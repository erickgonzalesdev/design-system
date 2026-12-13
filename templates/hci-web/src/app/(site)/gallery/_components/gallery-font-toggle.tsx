"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/chrome/instrument";
import { hciLabelClass } from "@/lib/control";
import {
  DEFAULT_DEMO_FONT,
  DEMO_FONT_STORAGE_KEY,
  applyDemoFont,
  demoFontOptions,
  isDemoFontId,
  type DemoFontId,
} from "@/components/demo-font-provider";

export function GalleryFontToggle() {
  const [active, setActive] = useState<DemoFontId>(DEFAULT_DEMO_FONT);

  useEffect(() => {
    const raw = window.localStorage.getItem(DEMO_FONT_STORAGE_KEY);
    const next =
      raw === "jetbrains"
        ? DEFAULT_DEMO_FONT
        : isDemoFontId(raw)
          ? raw
          : DEFAULT_DEMO_FONT;
    setActive(next);
    applyDemoFont(next);
  }, []);

  function select(id: DemoFontId) {
    setActive(id);
    applyDemoFont(id);
    window.localStorage.setItem(DEMO_FONT_STORAGE_KEY, id);
  }

  const sample = demoFontOptions.find((o) => o.id === active)?.sample ?? "";

  return (
    <section
      id="fonts"
      className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-0"
    >
      <div className="flex flex-col gap-2">
        <Eyebrow>Type</Eyebrow>
        <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
          Font preview
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Demo defaults to Iosevka. Switch the entire UI — headlines, body,
          labels, buttons, charts — to Geist, Terminus, or Spleen. Choice
          sticks across routes.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className={hciLabelClass}>Font · demo</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Demo font">
          {demoFontOptions.map((opt) => (
            <Button
              key={opt.id}
              size="sm"
              variant={active === opt.id ? "primary" : "ghost"}
              onClick={() => select(opt.id)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
        <p className="text-base tracking-tight text-foreground">{sample}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The quick brown fox jumps over the lazy dog · 0123456789
        </p>
        <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ · Il1 O0 · labels · buttons
        </p>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/chrome/instrument";
import { hciLabelClass } from "@/lib/control";
import "./gallery-fonts.css";

const STORAGE_KEY = "hci-gallery-mono-font";

export const monoFontOptions = [
  { id: "geist", label: "Geist Mono", sample: "Geist Mono · default" },
  { id: "iosevka", label: "Iosevka", sample: "Iosevka · geometric" },
  { id: "jetbrains", label: "JetBrains Mono", sample: "JetBrains Mono · coding" },
  { id: "terminus", label: "Terminus", sample: "Terminus · bitmap-ish" },
] as const;

export type MonoFontId = (typeof monoFontOptions)[number]["id"];

function applyMonoFont(id: MonoFontId) {
  const root = document.documentElement;
  if (id === "geist") {
    root.removeAttribute("data-mono-font");
  } else {
    root.setAttribute("data-mono-font", id);
  }
}

export function GalleryFontToggle() {
  const [active, setActive] = useState<MonoFontId>("geist");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as MonoFontId | null;
    const next =
      saved && monoFontOptions.some((o) => o.id === saved) ? saved : "geist";
    setActive(next);
    applyMonoFont(next);
  }, []);

  function select(id: MonoFontId) {
    setActive(id);
    applyMonoFont(id);
    window.localStorage.setItem(STORAGE_KEY, id);
  }

  const sample = monoFontOptions.find((o) => o.id === active)?.sample ?? "";

  return (
    <section
      id="fonts"
      className="flex scroll-mt-20 flex-col gap-6 px-6 py-12 md:px-0"
    >
      <div className="flex flex-col gap-2">
        <Eyebrow>Type</Eyebrow>
        <h2 className="text-2xl font-normal tracking-tight text-foreground md:text-3xl">
          Mono preview
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Toggle the instrument mono stack site-wide while you decide. Default
          stays Geist Mono; Iosevka, JetBrains Mono, and Terminus are gallery
          previews only.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className={hciLabelClass}>Font · mono</h3>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Mono font">
          {monoFontOptions.map((opt) => (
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
        <p className="font-mono text-sm tracking-button text-foreground">
          {sample} · ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
        </p>
        <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Labels · buttons · tables · chart captions all follow --font-mono
        </p>
      </div>
    </section>
  );
}

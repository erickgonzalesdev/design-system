"use client";

import { useEffect } from "react";
import "@/app/(site)/gallery/_components/gallery-fonts.css";

export const DEMO_FONT_STORAGE_KEY = "hci-demo-font";

export const demoFontOptions = [
  { id: "geist", label: "Geist", sample: "Geist · default (sans + mono)" },
  { id: "iosevka", label: "Iosevka", sample: "Iosevka · whole demo" },
  { id: "jetbrains", label: "JetBrains Mono", sample: "JetBrains Mono · whole demo" },
  { id: "terminus", label: "Terminus", sample: "Terminus · whole demo" },
] as const;

export type DemoFontId = (typeof demoFontOptions)[number]["id"];

export function isDemoFontId(value: string | null): value is DemoFontId {
  return demoFontOptions.some((o) => o.id === value);
}

export function applyDemoFont(id: DemoFontId) {
  const root = document.documentElement;
  if (id === "geist") {
    root.removeAttribute("data-demo-font");
  } else {
    root.setAttribute("data-demo-font", id);
  }
}

function readSavedDemoFont(): DemoFontId | null {
  const saved =
    window.localStorage.getItem(DEMO_FONT_STORAGE_KEY) ??
    window.localStorage.getItem("hci-gallery-mono-font");
  return isDemoFontId(saved) ? saved : null;
}

/** Restores the gallery font choice across the whole demo site. */
export function DemoFontProvider() {
  useEffect(() => {
    const saved = readSavedDemoFont();
    if (saved) {
      applyDemoFont(saved);
      window.localStorage.setItem(DEMO_FONT_STORAGE_KEY, saved);
    }
  }, []);

  return null;
}

"use client";

import { useEffect } from "react";

export const DEMO_FONT_STORAGE_KEY = "hci-demo-font";
export const DEFAULT_DEMO_FONT = "iosevka" as const;

/** Removed gallery options map to the demo default. */
const RETIRED_DEMO_FONTS = new Set([
  "jetbrains",
  "geist",
  "spleen",
]);

export const demoFontOptions = [
  { id: "iosevka", label: "Iosevka", sample: "Iosevka · demo default" },
  { id: "terminus", label: "Terminus", sample: "Terminus · full UI" },
  {
    id: "terminus-iosevka",
    label: "Terminus + Iosevka",
    sample: "Terminus UI · Iosevka titles",
  },
] as const;

export type DemoFontId = (typeof demoFontOptions)[number]["id"];

export function isDemoFontId(value: string | null): value is DemoFontId {
  return demoFontOptions.some((o) => o.id === value);
}

export function applyDemoFont(id: DemoFontId) {
  const root = document.documentElement;
  // Iosevka is CSS default — only set an attribute for Terminus variants.
  if (id === DEFAULT_DEMO_FONT) {
    root.removeAttribute("data-demo-font");
  } else {
    root.setAttribute("data-demo-font", id);
  }
}

function readSavedDemoFont(): DemoFontId {
  const saved =
    window.localStorage.getItem(DEMO_FONT_STORAGE_KEY) ??
    window.localStorage.getItem("hci-gallery-mono-font");
  if (saved && RETIRED_DEMO_FONTS.has(saved)) return DEFAULT_DEMO_FONT;
  return isDemoFontId(saved) ? saved : DEFAULT_DEMO_FONT;
}

/** Restores the gallery font choice across the whole demo site. */
export function DemoFontProvider() {
  useEffect(() => {
    const saved = readSavedDemoFont();
    applyDemoFont(saved);
    window.localStorage.setItem(DEMO_FONT_STORAGE_KEY, saved);
  }, []);

  return null;
}

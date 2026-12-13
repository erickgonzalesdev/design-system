"use client";

import { useEffect } from "react";

export const DEMO_FONT_STORAGE_KEY = "hci-demo-font";
export const DEFAULT_DEMO_FONT = "iosevka" as const;

export const demoFontOptions = [
  { id: "iosevka", label: "Iosevka", sample: "Iosevka · demo default" },
  { id: "geist", label: "Geist", sample: "Geist · opt-in" },
  { id: "terminus", label: "Terminus", sample: "Terminus · opt-in" },
  { id: "spleen", label: "Spleen", sample: "Spleen · bitmap" },
] as const;

export type DemoFontId = (typeof demoFontOptions)[number]["id"];

export function isDemoFontId(value: string | null): value is DemoFontId {
  return demoFontOptions.some((o) => o.id === value);
}

export function applyDemoFont(id: DemoFontId) {
  const root = document.documentElement;
  // Iosevka is CSS default — only set an attribute for non-default faces.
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
  // Drop removed JetBrains option; fall back to Iosevka.
  if (saved === "jetbrains") return DEFAULT_DEMO_FONT;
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

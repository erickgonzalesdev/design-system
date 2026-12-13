export type SystemId = "cockpit" | "utopia" | "normie";

export type SystemEntry = {
  id: SystemId;
  label: string;
  blurb: string;
  href: string;
  galleryHref: string;
};

/** Demo-site paths — Utopia/Normie are embedded under the Cockpit deploy. */
export const SYSTEMS: readonly SystemEntry[] = [
  {
    id: "cockpit",
    label: "Cockpit",
    blurb: "HUD · Terminus",
    href: "/",
    galleryHref: "/gallery",
  },
  {
    id: "utopia",
    label: "Utopia",
    blurb: "Tufte · scholastic",
    href: "/utopia",
    galleryHref: "/utopia/gallery",
  },
  {
    id: "normie",
    label: "Normie",
    blurb: "Lyra · Geist",
    href: "/normie",
    galleryHref: "/normie/gallery",
  },
] as const;

export function systemById(id: SystemId): SystemEntry {
  const found = SYSTEMS.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown system: ${id}`);
  return found;
}

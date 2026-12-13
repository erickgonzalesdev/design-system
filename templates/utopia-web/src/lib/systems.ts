export type SystemId = "cockpit" | "utopia" | "normie";

export type SystemEntry = {
  id: SystemId;
  label: string;
  blurb: string;
  href: string;
};

const cockpit =
  process.env.NEXT_PUBLIC_COCKPIT_URL ?? "http://localhost:3000";
const normie =
  process.env.NEXT_PUBLIC_NORMIE_URL ?? "http://localhost:3002";

/** Standalone Utopia app — other systems via sibling ports / env URLs. */
export const SYSTEMS: readonly SystemEntry[] = [
  { id: "cockpit", label: "Cockpit", blurb: "HUD · Terminus", href: cockpit },
  { id: "utopia", label: "Utopia", blurb: "Tufte · scholastic", href: "/" },
  { id: "normie", label: "Normie", blurb: "Lyra · Geist", href: normie },
] as const;

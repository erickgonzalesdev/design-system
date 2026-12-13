export type SystemId = "cockpit" | "utopia" | "normie";

export type SystemEntry = {
  id: SystemId;
  label: string;
  blurb: string;
  href: string;
};

const cockpit =
  process.env.NEXT_PUBLIC_COCKPIT_URL ?? "http://localhost:3000";
const utopia =
  process.env.NEXT_PUBLIC_UTOPIA_URL ?? "http://localhost:3001";

/** Standalone Normie app — other systems via sibling ports / env URLs. */
export const SYSTEMS: readonly SystemEntry[] = [
  { id: "cockpit", label: "Cockpit", blurb: "HUD · Terminus", href: cockpit },
  { id: "utopia", label: "Utopia", blurb: "Tufte · scholastic", href: utopia },
  { id: "normie", label: "Normie", blurb: "Lyra · Geist", href: "/" },
] as const;

import type { Metadata } from "next";
import Link from "next/link";
import { SystemSwitcher } from "@/components/system-switcher";

export const metadata: Metadata = {
  title: "Normie · HCI",
  description:
    "Normie UI system demo — shadcn preset buFzo9A (Lyra, Neutral, Geist)",
};

export default function NormieLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="hci-normie">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-normie-lg py-normie-sm sm:flex-row sm:items-center sm:justify-between">
          <Link href="/normie" className="flex items-baseline gap-2">
            <span className="text-sm font-medium tracking-tight text-foreground">
              Normie
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              buFzo9A
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-normie-md">
            <SystemSwitcher current="normie" tone="normie" />
            <Link
              href="/normie/gallery"
              className="font-mono text-xs text-muted-foreground hover:text-foreground"
            >
              Gallery
            </Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}

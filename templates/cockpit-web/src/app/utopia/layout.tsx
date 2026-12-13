import type { Metadata } from "next";
import Link from "next/link";
import { SystemSwitcher } from "@/components/system-switcher";

export const metadata: Metadata = {
  title: "Utopia · HCI",
  description: "Utopia UI system demo — Tufte-influenced scholastic calm",
};

export default function UtopiaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="hci-utopia">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-8 py-4 md:flex-row md:items-center md:justify-between md:px-16">
          <Link href="/utopia" className="flex items-baseline gap-2">
            <span className="font-serif text-lg text-foreground">Utopia</span>
            <span className="font-sans text-xs tracking-wide text-muted-foreground">
              HCI system
            </span>
          </Link>
          <div className="flex flex-wrap items-center gap-4">
            <SystemSwitcher current="utopia" tone="utopia" />
            <Link
              href="/utopia/gallery"
              className="font-sans text-xs tracking-wide text-muted-foreground hover:text-foreground"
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

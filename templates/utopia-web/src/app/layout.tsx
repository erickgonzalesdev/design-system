import type { Metadata } from "next";
import Link from "next/link";
import { SystemSwitcher } from "@/components/system-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utopia",
  description: "Utopia UI system — Tufte-influenced scholastic web template",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-border">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-8 py-4 md:flex-row md:items-center md:justify-between md:px-16">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="text-lg text-foreground">Utopia</span>
              <span className="font-sans text-xs tracking-wide text-muted-foreground">
                standalone · :3001
              </span>
            </Link>
            <SystemSwitcher current="utopia" />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}

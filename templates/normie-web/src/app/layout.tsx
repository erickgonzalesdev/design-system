import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SystemSwitcher } from "@/components/system-switcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Normie",
  description:
    "Normie UI system — shadcn preset buFzo9A (Lyra, Neutral, Geist, radius 0)",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body className={GeistSans.className}>
        <header className="border-b border-border">
          <div className="mx-auto flex max-w-3xl flex-col gap-3 px-normie-lg py-normie-sm sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="text-sm font-medium tracking-tight">Normie</span>
              <span className="font-mono text-xs text-muted-foreground">
                standalone · :3002
              </span>
            </Link>
            <SystemSwitcher current="normie" />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}

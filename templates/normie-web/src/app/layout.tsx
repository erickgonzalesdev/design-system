import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Normie",
  description: "Normie UI system — Geist Mono, Vercel colors, radius 0",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistMono.variable}>
      <body className={GeistMono.className}>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { DemoFontProvider } from "@/components/demo-font-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "HCI Web",
  description:
    "HCI design system web app template — Next.js, Supabase, Vercel, shadcn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <DemoFontProvider />
        {children}
      </body>
    </html>
  );
}

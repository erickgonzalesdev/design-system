import type { Metadata } from "next";
import "./globals.css";
import "./demo-fonts.css";

export const metadata: Metadata = {
  title: "HCI Web",
  description:
    "Cockpit UI system template — Next.js, Supabase, Cloudflare/Vercel, shadcn",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}

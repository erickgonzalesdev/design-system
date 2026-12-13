import type { Metadata } from "next";
import { DemoFontProvider } from "@/components/demo-font-provider";
import "./globals.css";
import "./demo-fonts.css";

export const metadata: Metadata = {
  title: "HCI Web",
  description:
    "HCI design system web app template — Next.js, Supabase, Vercel, shadcn",
};

const demoFontBootScript = `(function(){try{var k='hci-demo-font';var f=localStorage.getItem(k)||localStorage.getItem('hci-gallery-mono-font');if(f==='jetbrains'||f==='geist'||f==='spleen'){f='iosevka';localStorage.setItem(k,f)}if(f==='terminus'||f==='terminus-iosevka'){document.documentElement.setAttribute('data-demo-font',f)}else{document.documentElement.removeAttribute('data-demo-font')}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: demoFontBootScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <DemoFontProvider />
        {children}
      </body>
    </html>
  );
}

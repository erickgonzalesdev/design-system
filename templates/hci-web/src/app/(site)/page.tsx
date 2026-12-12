import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

export default async function LandingPage() {
  const user = await getSessionUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader signedIn={Boolean(user)} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-16 px-4 py-16 md:py-24">
        <section className="flex flex-col gap-6">
          <Label variant="signal">HCI web template</Label>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
            Build product sites and signed-in apps on one design system.
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground md:text-base">
            Next.js · Supabase · Vercel · shadcn — with HCI tokens: pure black,
            radius 0, Geist, amber signal. Use the public site for the web app,
            then drop into the authenticated workspace when users sign in.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="signal">radius 0</Badge>
            <Badge variant="outline">#000 canvas</Badge>
            <Badge variant="outline">Supabase auth</Badge>
            <Badge variant="primary">shadcn registry</Badge>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {user ? (
              <Link
                href="/workspace"
                className={cn(buttonVariants({ variant: "primary" }))}
              >
                Open workspace
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(buttonVariants({ variant: "primary" }))}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className={cn(buttonVariants({ variant: "secondary" }))}
                >
                  Create account
                </Link>
              </>
            )}
            <Link
              href="/gallery"
              className={cn(buttonVariants({ variant: "secondary" }))}
            >
              Open gallery
            </Link>
            <Link
              href="/console"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              Instrument console
            </Link>
          </div>
        </section>

        <Separator />

        <section id="surfaces" className="scroll-mt-20 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Marketing / product",
              body: "Public landing and content pages that stay on HCI chrome — borders, signal color, dense type.",
              href: "/",
            },
            {
              title: "Design gallery",
              body: "Live visual demo of tokens, chrome, viz, and app surfaces — the design system representing itself.",
              href: "/gallery",
            },
            {
              title: "Ops console",
              body: "Optional dense console surfaces (sessions, metrics) when you need instrument-panel UI.",
              href: "/console",
            },
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex flex-col gap-2 border border-border p-4 transition-colors hover:border-muted-foreground"
            >
              <h2 className="text-sm font-semibold uppercase tracking-label text-foreground">
                {item.title}
              </h2>
              <p className="text-xs text-muted-foreground">{item.body}</p>
            </Link>
          ))}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

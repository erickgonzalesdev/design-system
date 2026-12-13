import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { buttonVariants } from "@/components/ui/button";
import { Eyebrow, PageFrame, SectionRule, TextItem } from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

const features = [
  {
    title: "Cockpit",
    body: "Dense HUD — pure black, Terminus, Plasticity data hues. This page.",
    href: "/",
  },
  {
    title: "Utopia",
    body: "Tufte / scholastic calm — cream paper, serif, margin notes.",
    href: "/utopia",
  },
  {
    title: "Normie",
    body: "shadcn Lyra + Neutral + Geist — ordinary product chrome, radius 0.",
    href: "/normie",
  },
  {
    title: "Design gallery",
    body: "Live Cockpit visual demo of tokens, controls, viz, and app surfaces.",
    href: "/gallery",
  },
] as const;

export default async function LandingPage() {
  const user = await getSessionUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader signedIn={Boolean(user)} />

      <main className="flex-1">
        <PageFrame>
          <section className="flex flex-col gap-5 px-6 py-20 md:px-0 md:py-28">
            <Eyebrow>HCI web template</Eyebrow>
            <h1 className="max-w-2xl text-4xl font-normal tracking-tight text-foreground md:text-5xl md:leading-tight">
              Product sites and signed-in apps without soft chrome
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              Next.js, Supabase, Cloudflare, shadcn. Pure black, radius 0, Terminus.
              Type leads; borders and color stay quiet.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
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
                className={cn(buttonVariants({ variant: "ghost" }))}
              >
                Open gallery
              </Link>
            </div>
          </section>

          <SectionRule />

          <section
            id="surfaces"
            className="scroll-mt-20 flex flex-col gap-10 px-6 py-14 md:px-0"
          >
            <div className="flex flex-col gap-3">
              <Eyebrow>Surfaces</Eyebrow>
              <h2 className="max-w-xl text-2xl font-normal tracking-tight text-foreground md:text-3xl">
                Three systems on one demo
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
                Use the System switcher in the header to jump between Cockpit,
                Utopia, and Normie — each keeps its own tokens and type.
              </p>
            </div>

            <div className="flex flex-col gap-8">
              {features.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col gap-2"
                >
                  <h3 className="text-sm font-medium text-foreground transition-colors group-hover:text-muted-foreground">
                    {item.title}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </Link>
              ))}
            </div>

            <ul className="flex flex-col gap-2">
              {[
                "Pure black canvas — no gray fills",
                "Radius 0 geometry",
                "White primary CTAs; quiet secondary actions",
                "Hairlines only when structure needs them",
              ].map((item) => (
                <TextItem key={item}>{item}</TextItem>
              ))}
            </ul>
          </section>
        </PageFrame>
      </main>

      <SiteFooter />
    </div>
  );
}

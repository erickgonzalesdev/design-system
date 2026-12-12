import Link from "next/link";
import { getSessionUser } from "@/lib/auth";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  ColorSwatch,
  PageFrame,
  SectionRule,
  SquareBullet,
  TagBox,
} from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

const features = [
  {
    title: "Marketing / product",
    body: "Public landing and content pages that stay on HCI chrome — hairline borders, Plasticity accents, dense mono labels.",
    href: "/",
    tone: "cyan",
  },
  {
    title: "Design gallery",
    body: "Live visual demo of tokens, chrome, viz, and app surfaces — the design system representing itself.",
    href: "/gallery",
    tone: "magenta",
  },
  {
    title: "Ops console",
    body: "Optional dense console surfaces (sessions, metrics) when you need instrument-panel UI.",
    href: "/console",
    tone: "orange",
  },
] as const;

export default async function LandingPage() {
  const user = await getSessionUser();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader signedIn={Boolean(user)} />

      <main className="flex-1">
        <PageFrame>
          <section className="flex flex-col items-center gap-6 px-6 py-20 text-center md:px-12 md:py-28">
            <TagBox tone="magenta">HCI web template</TagBox>
            <h1 className="max-w-3xl text-4xl font-normal tracking-tight text-foreground md:text-6xl md:leading-tight">
              Powerful product sites and signed-in apps, no soft chrome
            </h1>
            <p className="max-w-xl text-sm text-muted-foreground md:text-base">
              Next.js · Supabase · Cloudflare · shadcn — pure black, radius 0,
              Geist, Plasticity-matched accents (cyan CTAs, lime / magenta
              swatches). Public site + signed-in workspace.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {user ? (
                <Link
                  href="/workspace"
                  className={cn(
                    buttonVariants({ variant: "primary" }),
                    "gap-2",
                  )}
                >
                  Open workspace <span aria-hidden>›</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={cn(
                      buttonVariants({ variant: "primary" }),
                      "gap-2",
                    )}
                  >
                    Sign in <span aria-hidden>›</span>
                  </Link>
                  <Link
                    href="/signup"
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "gap-2",
                    )}
                  >
                    Create account <span aria-hidden>›</span>
                  </Link>
                </>
              )}
              <Link
                href="/gallery"
                className={cn(buttonVariants({ variant: "secondary" }), "gap-2")}
              >
                Open gallery <span aria-hidden>›</span>
              </Link>
            </div>
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <Badge variant="outline">radius 0</Badge>
              <Badge variant="outline">#000 canvas</Badge>
              <Badge variant="outline">Supabase auth</Badge>
              <Badge variant="primary">#3FD2FB</Badge>
            </div>
          </section>

          <SectionRule tone="orange" />

          <section
            id="surfaces"
            className="scroll-mt-20 flex flex-col gap-8 px-6 py-14 md:px-12"
          >
            <div className="flex flex-col items-start gap-3">
              <TagBox tone="magenta">The case for HCI</TagBox>
              <h2 className="max-w-2xl text-left text-3xl font-normal tracking-tight text-foreground md:text-4xl">
                One design system for marketing, product, and ops
              </h2>
              <p className="max-w-2xl text-left text-sm text-muted-foreground">
                Plasticity chrome matched directly — swatch tabs, boxed mono
                tags, hairline frame, cyan/white CTAs, multi-accent markers.
              </p>
            </div>

            <div className="grid gap-0 border border-border md:grid-cols-3">
              {features.map((item, i) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={cn(
                    "flex flex-col gap-3 p-5 transition-colors hover:border-muted-foreground",
                    i > 0 && "border-t border-border md:border-t-0 md:border-l",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <ColorSwatch tone={item.tone} />
                    <h3 className="text-sm font-medium uppercase tracking-label text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-left text-xs text-muted-foreground">
                    {item.body}
                  </p>
                  <span
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      "mt-auto w-fit gap-1",
                    )}
                  >
                    Open <span aria-hidden>›</span>
                  </span>
                </Link>
              ))}
            </div>

            <ul className="grid gap-2 sm:grid-cols-2">
              {(
                [
                  ["Pure black canvas — no gray fills", "white"],
                  ["Radius 0 geometry everywhere", "lime"],
                  ["Cyan primary CTAs + white secondary CTAs", "cyan"],
                  ["Hairline rules with colored end markers", "magenta"],
                ] as const
              ).map(([item, tone]) => (
                <SquareBullet key={item} tone={tone}>
                  {item}
                </SquareBullet>
              ))}
            </ul>
          </section>
        </PageFrame>
      </main>

      <SiteFooter />
    </div>
  );
}

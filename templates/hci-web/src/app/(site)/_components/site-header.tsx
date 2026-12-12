import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ColorSwatch } from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";

const links = [
  { href: "/gallery", label: "Gallery", tone: "lime" },
  { href: "/#surfaces", label: "Surfaces", tone: "magenta" },
] as const;

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between gap-4 border-x border-border px-4">
        <Link href="/" className="flex items-center gap-2">
          <ColorSwatch tone="cyan" className="size-3" />
          <span className="text-xs font-semibold uppercase tracking-brand text-foreground">
            HCI
          </span>
          <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Web
          </span>
        </Link>

        <nav className="flex items-center gap-0" aria-label="Site">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-2 border border-transparent px-3 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors hover:border-border hover:text-foreground"
            >
              <ColorSwatch tone={item.tone} />
              {item.label}
            </Link>
          ))}
          {signedIn ? (
            <Link
              href="/workspace"
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "ml-1 gap-1",
              )}
            >
              Workspace <span aria-hidden>›</span>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 border border-transparent px-3 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors hover:border-border hover:text-foreground"
              >
                <ColorSwatch tone="white" />
                Sign in
              </Link>
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ variant: "primary", size: "sm" }),
                  "ml-1 gap-1",
                )}
              >
                Get started <span aria-hidden>›</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

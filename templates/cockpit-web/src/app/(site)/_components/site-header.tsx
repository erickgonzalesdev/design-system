import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/#surfaces", label: "Surfaces" },
] as const;

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-12 w-full max-w-3xl items-center justify-between gap-6 px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-sm font-medium tracking-tight text-foreground">
            HCI
          </span>
          <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Web
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Site">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-2 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          {signedIn ? (
            <Link
              href="/workspace"
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "ml-2",
              )}
            >
              Workspace
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-2 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ variant: "primary", size: "sm" }),
                  "ml-2",
                )}
              >
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

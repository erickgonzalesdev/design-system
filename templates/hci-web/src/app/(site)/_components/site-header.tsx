import Link from "next/link";
import { Activity } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function SiteHeader({ signedIn }: { signedIn: boolean }) {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Activity className="size-4 text-primary" aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-brand text-primary">
            HCI
          </span>
          <Separator orientation="vertical" className="h-4" />
          <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Web
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Site">
          <Link
            href="/gallery"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Gallery
          </Link>
          <Link
            href="/#surfaces"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
          >
            Surfaces
          </Link>
          {signedIn ? (
            <Link
              href="/workspace"
              className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
            >
              Workspace
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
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

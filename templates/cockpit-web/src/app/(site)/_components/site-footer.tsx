import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-3 px-6 py-8 md:px-0">
        <p className="font-mono text-xs text-muted-foreground">
          HCI · Next.js · Cloudflare
        </p>
        <div className="flex gap-4 text-xs text-muted-foreground">
          <Link href="/gallery" className="hover:text-foreground">
            Gallery
          </Link>
          <Link href="/login" className="hover:text-foreground">
            Sign in
          </Link>
          <Link href="/workspace" className="hover:text-foreground">
            Workspace
          </Link>
          <Link href="/console" className="hover:text-foreground">
            Console
          </Link>
        </div>
      </div>
    </footer>
  );
}

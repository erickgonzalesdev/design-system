import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-6">
        <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
          HCI design system · Next.js · Cloudflare
        </p>
        <div className="flex gap-3 text-xs text-muted-foreground">
          <Link href="/gallery" className="hover:text-primary">
            Gallery
          </Link>
          <Link href="/login" className="hover:text-primary">
            Sign in
          </Link>
          <Link href="/workspace" className="hover:text-primary">
            Workspace
          </Link>
          <Link href="/console" className="hover:text-primary">
            Console
          </Link>
        </div>
      </div>
    </footer>
  );
}

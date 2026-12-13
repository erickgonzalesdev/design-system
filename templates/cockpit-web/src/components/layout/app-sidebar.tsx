"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { textNavClass } from "@/components/chrome/instrument";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/workspace", label: "Workspace" },
  { href: "/console", label: "Console" },
  { href: "/sessions", label: "Sessions" },
  { href: "/settings", label: "Settings" },
] as const;

export function AppSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-48 shrink-0 flex-col border-r border-border bg-background">
      <div className="px-5 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-sm font-medium tracking-tight text-foreground">
            HCI
          </span>
          <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            App
          </span>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3" aria-label="Primary">
        {nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                textNavClass,
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-1 px-5 py-4">
        <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Signed in
        </span>
        <span className="truncate font-mono text-xs text-foreground">
          {email}
        </span>
      </div>
    </aside>
  );
}

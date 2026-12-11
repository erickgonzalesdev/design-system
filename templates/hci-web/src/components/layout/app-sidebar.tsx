"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Gauge,
  Home,
  Radio,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const nav = [
  { href: "/workspace", label: "Workspace", icon: Home },
  { href: "/console", label: "Console", icon: Gauge },
  { href: "/sessions", label: "Sessions", icon: Radio },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export function AppSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2 border-b border-sidebar-border px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Activity className="size-4 text-sidebar-primary" aria-hidden />
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-brand text-sidebar-primary">
              HCI
            </span>
            <span className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              App
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-2" aria-label="Primary">
        {nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 border border-transparent px-3 py-2 text-xs font-medium uppercase tracking-button transition-colors",
                active
                  ? "border-sidebar-border bg-sidebar-accent text-sidebar-primary"
                  : "text-muted-foreground hover:border-sidebar-border hover:text-foreground",
              )}
            >
              <Icon className="size-3.5" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Separator />
      <div className="flex flex-col gap-1 px-4 py-3">
        <Label variant="muted">Signed in</Label>
        <span className="truncate font-mono text-xs uppercase tracking-button text-foreground">
          {email}
        </span>
      </div>
    </aside>
  );
}

import Link from "next/link";
import { SYSTEMS, type SystemId } from "@/lib/systems";
import { cn } from "@/lib/utils";

export function SystemSwitcher({
  current,
  className,
}: {
  current: SystemId;
  className?: string;
}) {
  return (
    <nav
      aria-label="UI system"
      className={cn(
        "flex flex-wrap items-center gap-1 font-sans text-xs tracking-wide",
        className,
      )}
    >
      <span className="mr-1 text-muted-foreground">System</span>
      {SYSTEMS.map((system) => {
        const active = system.id === current;
        const external = system.href.startsWith("http");
        return (
          <Link
            key={system.id}
            href={system.href}
            aria-current={active ? "page" : undefined}
            title={system.blurb}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className={cn(
              "border px-2 py-1 transition-colors",
              active
                ? "border-foreground bg-foreground text-background"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
            )}
          >
            {system.label}
          </Link>
        );
      })}
    </nav>
  );
}

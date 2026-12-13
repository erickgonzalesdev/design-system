import Link from "next/link";
import { SYSTEMS, type SystemId } from "@/lib/systems";
import { cn } from "@/lib/utils";

type Props = {
  current: SystemId;
  /** Visual dialect of the host system */
  tone?: "cockpit" | "utopia" | "normie";
  className?: string;
};

/**
 * Hard-navigates between the three UI systems on the demo site.
 * Each host styles the chrome in its own dialect — never shared theme CSS.
 */
export function SystemSwitcher({
  current,
  tone = "cockpit",
  className,
}: Props) {
  return (
    <nav
      aria-label="UI system"
      className={cn(
        "flex flex-wrap items-center gap-1",
        tone === "cockpit" && "font-mono text-xs uppercase tracking-label",
        tone === "utopia" && "font-sans text-xs tracking-wide",
        tone === "normie" && "font-mono text-xs tracking-wide",
        className,
      )}
    >
      <span
        className={cn(
          "mr-1",
          tone === "cockpit" && "text-muted-foreground",
          tone === "utopia" && "text-muted-foreground",
          tone === "normie" && "text-muted-foreground",
        )}
      >
        System
      </span>
      {SYSTEMS.map((system) => {
        const active = system.id === current;
        return (
          <Link
            key={system.id}
            href={system.href}
            aria-current={active ? "page" : undefined}
            title={system.blurb}
            className={cn(
              "border px-2 py-1 transition-colors",
              tone === "cockpit" &&
                (active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"),
              tone === "utopia" &&
                (active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"),
              tone === "normie" &&
                (active
                  ? "border-transparent bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"),
            )}
          >
            {system.label}
          </Link>
        );
      })}
    </nav>
  );
}

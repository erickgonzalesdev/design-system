import * as React from "react";
import { cn } from "@/registry/default/lib/utils";

/** Loading placeholder — hairline border, no soft pulse wash. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse border border-border bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };

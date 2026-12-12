import * as React from "react";
import { cn } from "@/registry/default/lib/utils";

/** Native select styled as HCI — dense mono, sharp edges. */
function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(
        "flex h-7 w-full appearance-none border border-input bg-background px-2 py-1 font-mono text-xs uppercase tracking-button text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export { Select };

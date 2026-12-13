import * as React from "react";
import { cn } from "@/registry/utopia/lib/utils";

/** Tufte-style margin note — floats into the margin column on wide viewports. */
function MarginNote({
  className,
  ...props
}: React.ComponentProps<"aside">) {
  return (
    <aside
      data-slot="margin-note"
      className={cn(
        "float-right clear-right mt-1 w-full text-sm leading-snug text-muted-foreground md:ml-4 md:w-[42%]",
        className,
      )}
      {...props}
    />
  );
}

export { MarginNote };

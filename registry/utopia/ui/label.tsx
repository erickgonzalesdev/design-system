import * as React from "react";
import { cn } from "@/registry/utopia/lib/utils";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "font-sans text-xs tracking-wide text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Label };

import * as React from "react";
import { cn } from "@/registry/utopia/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center border border-border px-1.5 py-0.5 font-sans text-[10px] tracking-wide text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };

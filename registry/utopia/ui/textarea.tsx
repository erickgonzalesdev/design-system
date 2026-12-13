import * as React from "react";
import { cn } from "@/registry/utopia/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-24 w-full border border-border bg-background px-3 py-2 font-serif text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-foreground disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };

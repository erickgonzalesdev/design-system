import * as React from "react";
import { cn } from "@/registry/utopia/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-9 w-full border border-border bg-background px-3 font-serif text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-foreground disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };

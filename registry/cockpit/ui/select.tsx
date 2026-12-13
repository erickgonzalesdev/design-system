import * as React from "react";
import { hciFieldControlClass } from "@/registry/cockpit/lib/control";
import { cockpitGlyph } from "@/registry/cockpit/lib/glyphs";
import { cn } from "@/registry/cockpit/lib/utils";

/** Native select styled as HCI — dense mono, sharp edges, Terminus chevron. */
function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <span className="relative inline-flex w-full min-w-0">
      <select
        data-slot="select"
        className={cn(
          "flex h-7 w-full appearance-none py-1 pr-7",
          hciFieldControlClass,
          className,
        )}
        {...props}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 font-mono text-[10px] leading-none text-muted-foreground"
      >
        {cockpitGlyph("expand")}
      </span>
    </span>
  );
}

export { Select };

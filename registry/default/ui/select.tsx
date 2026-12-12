import * as React from "react";
import { hciFieldControlClass } from "@/registry/default/lib/control";
import { cn } from "@/registry/default/lib/utils";

/** Native select styled as HCI — dense mono, sharp edges. */
function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(
        "flex h-7 appearance-none py-1",
        hciFieldControlClass,
        className,
      )}
      {...props}
    />
  );
}

export { Select };

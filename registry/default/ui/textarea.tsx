import * as React from "react";
import { hciFieldControlClass } from "@/registry/default/lib/control";
import { cn } from "@/registry/default/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("flex min-h-20 py-1.5", hciFieldControlClass, className)}
      {...props}
    />
  );
}

export { Textarea };

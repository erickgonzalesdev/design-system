import * as React from "react";
import { hciFieldControlClass } from "@/lib/control";
import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn("flex h-7 py-1", hciFieldControlClass, className)}
      {...props}
    />
  );
}

export { Input };

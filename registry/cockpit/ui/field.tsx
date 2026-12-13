import * as React from "react";
import {
  hciCaptionClass,
  hciLabelClass,
} from "@/registry/cockpit/lib/control";
import { cn } from "@/registry/cockpit/lib/utils";

function Field({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

function FieldLabel({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="field-label"
      className={cn(hciLabelClass, className)}
      {...props}
    />
  );
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(hciCaptionClass, className)}
      {...props}
    />
  );
}

function FieldError({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-error"
      className={cn(hciCaptionClass, "text-destructive", className)}
      {...props}
    />
  );
}

export { Field, FieldLabel, FieldDescription, FieldError };

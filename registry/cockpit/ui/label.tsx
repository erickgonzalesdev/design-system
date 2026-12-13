import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/cockpit/lib/utils";

const labelVariants = cva(
  "inline-block font-sans text-xs font-medium uppercase tracking-label leading-snug",
  {
    variants: {
      variant: {
        default: "text-muted-foreground",
        primary: "text-foreground",
        muted: "text-muted-foreground",
        signal: "text-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type LabelProps = React.ComponentProps<"label"> &
  VariantProps<typeof labelVariants>;

function Label({ className, variant, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(labelVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Label, labelVariants };

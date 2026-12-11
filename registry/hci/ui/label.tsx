import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/hci/lib/utils";

const labelVariants = cva(
  "inline-block font-sans text-[11px] font-medium uppercase tracking-[0.08em] leading-snug",
  {
    variants: {
      variant: {
        default: "text-[#B0B8C1]",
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

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/hci/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center border px-2 py-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.08em]",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        primary: "border-primary bg-primary text-primary-foreground",
        outline: "border-border bg-transparent text-[#B0B8C1]",
        signal: "border-border bg-background text-primary",
        success: "border-border bg-background text-[#00E676]",
        warning: "border-border bg-background text-[#FFD600]",
        destructive: "border-border bg-background text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };

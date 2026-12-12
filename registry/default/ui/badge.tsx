import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/default/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center font-mono text-xs font-medium uppercase tracking-label",
  {
    variants: {
      variant: {
        default: "text-foreground",
        primary: "text-foreground",
        outline: "text-muted-foreground",
        signal: "text-foreground",
        success: "text-chart-1",
        warning: "text-chart-4",
        destructive: "text-destructive",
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

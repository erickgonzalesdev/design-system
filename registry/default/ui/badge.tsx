import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/default/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center border px-2 py-0.5 font-sans text-xs font-medium uppercase tracking-label",
  {
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        primary: "border-primary bg-primary text-primary-foreground",
        outline: "border-border bg-transparent text-muted-foreground",
        signal: "border-border bg-background text-primary",
        success: "border-border bg-background text-chart-1",
        warning: "border-border bg-background text-chart-4",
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

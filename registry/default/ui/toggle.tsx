"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/default/lib/utils";

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-1 border font-mono text-xs font-medium uppercase tracking-button outline-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground",
  {
    variants: {
      variant: {
        default:
          "border-border bg-background text-foreground hover:border-muted-foreground",
        outline:
          "border-border bg-transparent text-foreground hover:border-muted-foreground",
      },
      size: {
        sm: "h-6 px-2",
        default: "h-7 px-3",
        lg: "h-8 px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant,
  size,
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };

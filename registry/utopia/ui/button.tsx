import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/utopia/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 border font-sans text-xs tracking-wide transition-colors outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:opacity-90",
        outline:
          "border-border bg-background text-foreground hover:border-foreground",
        ghost:
          "border-transparent bg-transparent text-foreground underline-offset-2 hover:underline",
        destructive:
          "border-transparent bg-destructive text-primary-foreground hover:opacity-90",
      },
      size: {
        sm: "h-7 px-2",
        default: "h-8 px-3",
        lg: "h-9 px-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };

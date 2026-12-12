import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/default/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 whitespace-nowrap border font-mono text-xs font-medium uppercase tracking-button transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "border-border bg-background text-foreground hover:border-muted-foreground",
        /* Plasticity primary CTA — solid cyan, black mono label */
        primary:
          "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
        /* Plasticity secondary CTA — solid white, black mono label */
        secondary:
          "border-secondary bg-secondary text-secondary-foreground hover:bg-secondary/90",
        ghost:
          "border-transparent bg-transparent text-muted-foreground hover:border-border hover:text-foreground",
        destructive:
          "border-destructive bg-background text-destructive hover:bg-destructive hover:text-primary-foreground",
        outline:
          "border-border bg-transparent text-foreground hover:border-muted-foreground",
      },
      size: {
        sm: "h-6 px-2 text-xs",
        default: "h-7 px-3",
        lg: "h-8 px-4 text-sm",
        icon: "size-7",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/registry/hci/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 whitespace-nowrap border font-sans text-xs font-medium uppercase tracking-[0.06em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default:
          "border-border bg-background text-foreground hover:border-border-strong hover:border-[#6B7785]",
        primary:
          "border-primary bg-primary text-primary-foreground hover:border-[#FF6A00] hover:bg-[#FF6A00]",
        secondary:
          "border-border bg-background text-foreground hover:border-[#6B7785]",
        ghost:
          "border-transparent bg-transparent text-[#B0B8C1] hover:border-border hover:text-foreground",
        destructive:
          "border-destructive bg-background text-destructive hover:bg-destructive hover:text-primary-foreground",
        outline:
          "border-border bg-transparent text-foreground hover:border-[#6B7785]",
      },
      size: {
        sm: "h-6 px-2 text-[11px]",
        default: "h-7 px-3",
        lg: "h-8 px-4 text-[13px]",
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

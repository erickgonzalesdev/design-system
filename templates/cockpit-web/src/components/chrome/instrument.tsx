import * as React from "react";
import { cn } from "@/lib/utils";

/** Shared mono nav chrome — gallery TextNav + app sidebar links. */
export const textNavClass =
  "px-2 py-2 font-mono text-xs uppercase tracking-label transition-colors";

/** Quiet mono eyebrow — no box, no swatch. */
export function Eyebrow({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="eyebrow"
      className={cn(
        "font-mono text-xs uppercase tracking-label text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}

/** Plain hairline — no colored end caps. */
export function SectionRule({ className }: { className?: string }) {
  return (
    <div
      data-slot="section-rule"
      className={cn("h-px w-full bg-border", className)}
      aria-hidden
    />
  );
}

/** Content column — no side frame borders. */
export function PageFrame({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-frame"
      className={cn("relative mx-auto w-full max-w-3xl", className)}
      {...props}
    >
      {children}
    </div>
  );
}

/** Plain text nav control — no swatch, no outline hover box. */
export function TextNav({
  active = false,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      data-slot="text-nav"
      data-active={active ? "true" : undefined}
      className={cn(
        textNavClass,
        "text-muted-foreground hover:text-foreground",
        active && "text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

/** Minimal list item — muted dash, no color square. */
export function TextItem({
  className,
  children,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      className={cn(
        "font-mono text-xs uppercase tracking-button text-muted-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </li>
  );
}

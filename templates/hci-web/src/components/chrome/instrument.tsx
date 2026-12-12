import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Quiet instrument markers — use sparingly.
 * Prefer type + whitespace over colored swatches / boxed tags.
 */
export const instrumentTones = [
  "lime",
  "cyan",
  "amber",
  "red",
  "white",
] as const;

export type InstrumentTone = (typeof instrumentTones)[number];

const toneInk: Record<InstrumentTone, string> = {
  lime: "text-chart-1",
  cyan: "text-chart-2",
  amber: "text-chart-3",
  red: "text-chart-4",
  white: "text-chart-5",
};

/** Data/sample square — dim fill + full outline (never solid neon). */
export function ColorSwatch({
  tone,
  className,
  ...props
}: React.ComponentProps<"span"> & { tone: InstrumentTone }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-2.5 shrink-0 border border-current bg-current/40",
        toneInk[tone],
        className,
      )}
      {...props}
    />
  );
}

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
        "px-2 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors",
        "hover:text-foreground",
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

/** @deprecated Prefer Eyebrow — kept as alias during cleanup. */
export const TagBox = Eyebrow;

/** @deprecated Prefer TextItem. */
export function SquareBullet({
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { tone?: InstrumentTone }) {
  return (
    <TextItem className={className} {...props}>
      {children}
    </TextItem>
  );
}

/** @deprecated Prefer TextNav. */
export function SwatchTab({
  active = false,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  tone?: InstrumentTone;
  active?: boolean;
}) {
  return (
    <TextNav active={active} className={className} {...props}>
      {children}
    </TextNav>
  );
}

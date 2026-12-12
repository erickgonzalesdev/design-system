import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Plasticity accent tones — measured from https://www.plasticity.xyz/
 * lime #68FF21 · cyan #3FD2FB · amber #FFB801 · orange #FF7121 · magenta #F365FF
 */
export const instrumentTones = [
  "lime",
  "cyan",
  "amber",
  "orange",
  "magenta",
  "white",
] as const;

export type InstrumentTone = (typeof instrumentTones)[number];

const toneFill: Record<InstrumentTone, string> = {
  lime: "bg-chart-1",
  cyan: "bg-chart-2",
  amber: "bg-chart-3",
  orange: "bg-chart-4",
  magenta: "bg-chart-5",
  white: "bg-secondary",
};

const toneBorder: Record<InstrumentTone, string> = {
  lime: "border-chart-1",
  cyan: "border-chart-2",
  amber: "border-chart-3",
  orange: "border-chart-4",
  magenta: "border-chart-5",
  white: "border-secondary",
};

/** Tiny solid square — Plasticity nav / section marker. */
export function ColorSwatch({
  tone,
  className,
  ...props
}: React.ComponentProps<"span"> & { tone: InstrumentTone }) {
  return (
    <span
      aria-hidden
      className={cn("inline-block size-2.5 shrink-0", toneFill[tone], className)}
      {...props}
    />
  );
}

/**
 * Mono uppercase outline tag — Plasticity “THE CASE FOR…” style.
 * Accent border + leading swatch; fill stays pure black.
 */
export function TagBox({
  tone = "magenta",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { tone?: InstrumentTone }) {
  return (
    <span
      data-slot="tag-box"
      className={cn(
        "inline-flex w-fit items-center gap-2 border px-2.5 py-1.5 font-mono text-xs font-medium uppercase tracking-label text-foreground",
        toneBorder[tone],
        className,
      )}
      {...props}
    >
      <ColorSwatch tone={tone} className="size-2" />
      {children}
    </span>
  );
}

/** Hairline section rule with colored end squares. */
export function SectionRule({
  tone = "orange",
  className,
}: {
  tone?: InstrumentTone;
  className?: string;
}) {
  return (
    <div
      data-slot="section-rule"
      className={cn("flex w-full items-center gap-0", className)}
      aria-hidden
    >
      <ColorSwatch tone={tone} className="size-1.5" />
      <div className="h-px flex-1 bg-border" />
      <ColorSwatch tone={tone} className="size-1.5" />
    </div>
  );
}

/** Centered column with vertical hairline frame. */
export function PageFrame({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-frame"
      className={cn(
        "relative mx-auto w-full max-w-5xl border-x border-border",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/** Tab / nav cell with leading Plasticity color square. */
export function SwatchTab({
  tone,
  active = false,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & {
  tone: InstrumentTone;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      data-slot="swatch-tab"
      data-active={active ? "true" : undefined}
      className={cn(
        "inline-flex items-center gap-2 border border-transparent px-3 py-2 font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors",
        "hover:border-border hover:text-foreground",
        active && cn(toneBorder[tone], "text-foreground"),
        className,
      )}
      {...props}
    >
      <ColorSwatch tone={tone} />
      {children}
    </button>
  );
}

/** Square bullet list item. */
export function SquareBullet({
  tone = "cyan",
  className,
  children,
  ...props
}: React.ComponentProps<"li"> & { tone?: InstrumentTone }) {
  return (
    <li
      className={cn(
        "flex items-start gap-2 font-mono text-xs uppercase tracking-button text-muted-foreground",
        className,
      )}
      {...props}
    >
      <ColorSwatch tone={tone} className="mt-0.5 size-2" />
      <span>{children}</span>
    </li>
  );
}

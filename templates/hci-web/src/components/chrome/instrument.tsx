import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Plasticity-inspired chrome tones — mapped to HCI amber instrument tokens
 * (no green / teal / magenta).
 */
export const instrumentTones = [
  "white",
  "orange",
  "amber",
  "red",
  "yellow",
  "ink",
] as const;

export type InstrumentTone = (typeof instrumentTones)[number];

const toneFill: Record<InstrumentTone, string> = {
  white: "bg-chart-1",
  orange: "bg-chart-2",
  amber: "bg-primary",
  red: "bg-destructive",
  yellow: "bg-chart-5",
  ink: "bg-foreground",
};

const toneBorder: Record<InstrumentTone, string> = {
  white: "border-chart-1",
  orange: "border-chart-2",
  amber: "border-primary",
  red: "border-destructive",
  yellow: "border-chart-5",
  ink: "border-foreground",
};

/** Tiny solid square — Plasticity-style wayfinding marker. */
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
 * Mono uppercase outline tag — like Plasticity “THE CASE FOR…”.
 * Border uses the tone; fill stays pure black.
 */
export function TagBox({
  tone = "amber",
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

/** Hairline section rule with colored end squares (Plasticity page frame). */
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

/**
 * Centered page column with vertical frame rules — Plasticity marketing frame.
 * Keep fills black; only hairline borders.
 */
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

/** Tab / nav cell with leading color square. */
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

/** Square bullet list item for feature rows. */
export function SquareBullet({
  tone = "amber",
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

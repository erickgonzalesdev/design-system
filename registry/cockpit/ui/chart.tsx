import * as React from "react";
import { cn } from "@/lib/utils";

/** Theme series tokens — map to --chart-1 … --chart-5 */
export const chartSeries = [
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
] as const;

export type ChartSeriesToken = (typeof chartSeries)[number];

export const chartSeriesClass: Record<ChartSeriesToken, string> = {
  "chart-1": "text-chart-1",
  "chart-2": "text-chart-2",
  "chart-3": "text-chart-3",
  "chart-4": "text-chart-4",
  "chart-5": "text-chart-5",
};

export function seriesToken(index: number): ChartSeriesToken {
  return chartSeries[index % chartSeries.length]!;
}

export function seriesClass(index: number): string {
  return chartSeriesClass[seriesToken(index)];
}

export function ChartFrame({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chart-frame"
      className={cn(
        "flex flex-col gap-3 bg-card text-card-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function ChartHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chart-header"
      className={cn("flex flex-col gap-1 pb-2", className)}
      {...props}
    />
  );
}

export function ChartTitle({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="chart-title"
      className={cn(
        "font-sans text-xs font-semibold uppercase tracking-label text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function ChartDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="chart-description"
      className={cn("font-mono text-xs uppercase tracking-button text-muted-foreground", className)}
      {...props}
    />
  );
}

export function ChartBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="chart-body"
      className={cn("py-2", className)}
      {...props}
    />
  );
}

export type ChartLegendItem = {
  label: string;
  series?: ChartSeriesToken | number;
};

export function ChartLegend({
  items,
  className,
}: {
  items: ChartLegendItem[];
  className?: string;
}) {
  return (
    <ul
      data-slot="chart-legend"
      className={cn("flex flex-wrap gap-4 pb-1", className)}
    >
      {items.map((item, i) => {
        const token =
          typeof item.series === "string"
            ? item.series
            : seriesToken(item.series ?? i);
        return (
          <li
            key={item.label}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-button text-muted-foreground"
          >
            <span
              className={cn(
                "size-1.5 shrink-0",
                chartThickMarkClass,
                chartSeriesClass[token],
              )}
              aria-hidden
            />
            {item.label}
          </li>
        );
      })}
    </ul>
  );
}

/** Shared scale helpers for SVG charts (viewBox units). */
export function extent(
  values: number[],
  pad = 0,
): { min: number; max: number } {
  if (values.length === 0) return { min: 0, max: 1 };
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  return { min: min - span * pad, max: max + span * pad };
}

export function scaleLinear(
  value: number,
  domain: [number, number],
  range: [number, number],
): number {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  if (d1 === d0) return (r0 + r1) / 2;
  return r0 + ((value - d0) / (d1 - d0)) * (r1 - r0);
}

/**
 * Sharp series polyline stroke — fine (0.85px), butt caps, miter joins.
 * Just under chrome 1px rules — readable without a neon tube.
 */
export const chartSeriesStrokeWidth = 0.85;

export const chartStrokeProps = {
  fill: "none" as const,
  strokeWidth: chartSeriesStrokeWidth,
  strokeLinecap: "butt" as const,
  strokeLinejoin: "miter" as const,
  strokeMiterlimit: 2,
  vectorEffect: "non-scaling-stroke" as const,
};

/**
 * Thick filled geometry — system rule for every filled square/rect thicker
 * than a hairline stroke (meters, bars, heat cells, plot marks, legend
 * swatches, timeline markers): dim series fill (~40%) + full-chroma 1px
 * outline. Pair SVG use with `fill-current stroke-current` + series class.
 * Do not use on hairline polylines (solid stroke, fill none). Progress meters/bars
 * show the value band only — no empty unfinished track.
 */
export const chartThickBandProps = {
  fillOpacity: 0.4,
  strokeWidth: 1,
  vectorEffect: "non-scaling-stroke" as const,
  shapeRendering: "crispEdges" as const,
};

/** HTML twin of `chartThickBandProps` — dim fill + full-chroma border. */
export const chartThickMarkClass = "border border-current bg-current/40";

/** SVG class pair for thick filled marks. */
export const chartThickFillClass = "fill-current stroke-current";

/** Square plot mark — never circles. Thick outline + dim fill. */
export function ChartMark({
  x,
  y,
  size = 4,
  className,
}: {
  x: number;
  y: number;
  size?: number;
  className?: string;
}) {
  const half = size / 2;
  return (
    <rect
      data-slot="chart-mark"
      x={x - half}
      y={y - half}
      width={size}
      height={size}
      className={cn(chartThickFillClass, className)}
      {...chartThickBandProps}
    />
  );
}

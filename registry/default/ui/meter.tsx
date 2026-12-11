import * as React from "react";
import {
  chartSeriesClass,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";
import { cn } from "@/registry/default/lib/utils";

export type MeterProps = React.ComponentProps<"div"> & {
  value: number;
  min?: number;
  max?: number;
  /** Optional threshold bands drawn as tick marks (0–1 of track) */
  ticks?: number[];
  series?: ChartSeriesToken | number;
  label?: string;
  showValue?: boolean;
  formatValue?: (value: number) => string;
};

function Meter({
  value,
  min = 0,
  max = 100,
  ticks = [0.25, 0.5, 0.75],
  series = 2,
  label,
  showValue = true,
  formatValue = (v) => String(Math.round(v)),
  className,
  ...props
}: MeterProps) {
  const token =
    typeof series === "string" ? series : seriesToken(series);
  const clamped = Math.min(max, Math.max(min, value));
  const pct = max === min ? 0 : ((clamped - min) / (max - min)) * 100;

  return (
    <div
      data-slot="meter"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-2">
          {label ? (
            <span className="font-sans text-xs font-medium uppercase tracking-label text-muted-foreground">
              {label}
            </span>
          ) : (
            <span />
          )}
          {showValue ? (
            <span className="font-mono text-xs uppercase tracking-button text-foreground">
              {formatValue(clamped)}
            </span>
          ) : null}
        </div>
      )}
      <svg
        data-slot="meter-track"
        viewBox="0 0 100 8"
        preserveAspectRatio="none"
        role="meter"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-label={label}
        className="h-2 w-full overflow-hidden border border-border bg-background"
      >
        <rect
          x={0}
          y={0}
          width={pct}
          height={8}
          className={cn("fill-current", chartSeriesClass[token])}
          shapeRendering="crispEdges"
        />
        {ticks.map((t) => (
          <line
            key={t}
            x1={t * 100}
            x2={t * 100}
            y1={0}
            y2={8}
            className="stroke-border"
            strokeWidth={1}
            strokeLinecap="butt"
            vectorEffect="non-scaling-stroke"
            shapeRendering="crispEdges"
          />
        ))}
      </svg>
    </div>
  );
}

export { Meter };

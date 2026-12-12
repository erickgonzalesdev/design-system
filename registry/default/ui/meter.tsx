import * as React from "react";
import {
  chartSeriesClass,
  chartThickBandProps,
  chartTrackOutlineProps,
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
  const token = typeof series === "string" ? series : seriesToken(series);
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
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        role="meter"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-label={label}
        className="h-2.5 w-full overflow-visible"
      >
        {/* Full track: outline only — no gray empty fill */}
        <rect
          x={0.5}
          y={0.5}
          width={99}
          height={9}
          className="stroke-border"
          {...chartTrackOutlineProps}
        />
        {/* Value: brighter dim fill + full series outline */}
        {pct > 0 ? (
          <rect
            x={0.5}
            y={0.5}
            width={Math.max(0, pct - 1)}
            height={9}
            className={cn(
              "fill-current stroke-current",
              chartSeriesClass[token],
            )}
            {...chartThickBandProps}
          />
        ) : null}
        {ticks.map((t) => (
          <line
            key={t}
            x1={t * 100}
            x2={t * 100}
            y1={0}
            y2={10}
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

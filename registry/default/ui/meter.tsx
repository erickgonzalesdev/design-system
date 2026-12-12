import * as React from "react";
import { toPercent } from "@/registry/default/lib/math";
import {
  chartSeriesClass,
  chartThickBandProps,
  chartThickFillClass,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";
import { cn } from "@/registry/default/lib/utils";

export type MeterProps = React.ComponentProps<"div"> & {
  value: number;
  min?: number;
  max?: number;
  series?: ChartSeriesToken | number;
  label?: string;
  showValue?: boolean;
  formatValue?: (value: number) => string;
};

function Meter({
  value,
  min = 0,
  max = 100,
  series = 2,
  label,
  showValue = true,
  formatValue = (v) => String(Math.round(v)),
  className,
  ...props
}: MeterProps) {
  const token = typeof series === "string" ? series : seriesToken(series);
  const pct = toPercent(value, min, max);
  const clamped = min + (pct / 100) * (max - min);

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
        data-slot="meter-value"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        role="meter"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-label={label}
        className="h-2.5 w-full overflow-visible"
      >
        {/* Value band only — no empty/unfinished track */}
        {pct > 0 ? (
          <rect
            x={0.5}
            y={0.5}
            width={Math.max(0, pct - 1)}
            height={9}
            className={cn(
              chartThickFillClass,
              chartSeriesClass[token],
            )}
            {...chartThickBandProps}
          />
        ) : null}
      </svg>
    </div>
  );
}

export { Meter };

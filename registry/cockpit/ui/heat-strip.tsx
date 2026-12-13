import * as React from "react";
import {
  ChartBody,
  ChartDescription,
  ChartFrame,
  ChartHeader,
  ChartTitle,
  chartSeriesClass,
  chartThickBandProps,
  chartThickFillClass,
  chartThickMarkClass,
  type ChartSeriesToken,
} from "@/registry/cockpit/ui/chart";
import { cn } from "@/registry/cockpit/lib/utils";

export type HeatStripProps = {
  /** Values 0–1 (or absolute if max provided) */
  values: number[];
  max?: number;
  title?: string;
  description?: string;
  className?: string;
  /** Map intensity bands to series tokens (low → high) */
  ramp?: ChartSeriesToken[];
  labels?: string[];
};

function bandToken(
  t: number,
  ramp: ChartSeriesToken[],
): ChartSeriesToken {
  const idx = Math.min(
    ramp.length - 1,
    Math.max(0, Math.floor(t * ramp.length)),
  );
  return ramp[idx] ?? "chart-3";
}

/**
 * Sequential intensity strip. Default ramp is green → amber → red
 * (normal instrument heat), not the full categorical series set.
 */
function HeatStrip({
  values,
  max,
  title,
  description,
  className,
  ramp = ["chart-1", "chart-3", "chart-4"],
  labels,
}: HeatStripProps) {
  const peak = max ?? Math.max(1, ...values);
  const cellW = 12;
  const gap = 2;
  const h = 28;
  const w = values.length * (cellW + gap) - gap;
  const bandLabels =
    ramp.length === 3 ? ["Low", "Mid", "High"] : ramp.map((_, i) => `${i + 1}`);

  return (
    <ChartFrame className={className}>
      {(title || description) && (
        <ChartHeader>
          {title ? <ChartTitle>{title}</ChartTitle> : null}
          {description ? (
            <ChartDescription>{description}</ChartDescription>
          ) : null}
        </ChartHeader>
      )}
      <ChartBody className="overflow-x-auto">
        <svg
          data-slot="heat-strip"
          viewBox={`0 0 ${Math.max(w, 1)} ${h + (labels ? 14 : 0)}`}
          role="img"
          aria-label={title ?? "Heat strip"}
          className="h-10 w-full min-w-64"
        >
          {values.map((v, i) => {
            const t = Math.min(1, Math.max(0, v / peak));
            const token = bandToken(t, ramp);
            const x = i * (cellW + gap);
            return (
              <g key={i}>
                <rect
                  x={x + 0.5}
                  y={0.5}
                  width={cellW - 1}
                  height={h - 1}
                  className={cn(
                    chartThickFillClass,
                    chartSeriesClass[token],
                  )}
                  {...chartThickBandProps}
                />
                {labels?.[i] ? (
                  <text
                    x={x + cellW / 2}
                    y={h + 11}
                    textAnchor="middle"
                    className="fill-muted-foreground font-mono text-[8px] uppercase"
                  >
                    {labels[i]}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          {ramp.map((token, i) => (
            <span
              key={token}
              className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-button text-muted-foreground"
            >
              <span
                className={cn(
                  "size-1.5",
                  chartThickMarkClass,
                  chartSeriesClass[token],
                )}
                aria-hidden
              />
              {bandLabels[i]}
            </span>
          ))}
        </div>
      </ChartBody>
    </ChartFrame>
  );
}

export { HeatStrip };

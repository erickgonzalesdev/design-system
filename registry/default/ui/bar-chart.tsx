import * as React from "react";
import {
  ChartBody,
  ChartDescription,
  ChartFrame,
  ChartHeader,
  ChartLegend,
  ChartTitle,
  chartSeriesClass,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";
import { cn } from "@/registry/default/lib/utils";

export type BarChartDatum = {
  label: string;
  value: number;
  series?: ChartSeriesToken | number;
};

export type BarChartProps = {
  data: BarChartDatum[];
  title?: string;
  description?: string;
  max?: number;
  className?: string;
  showLegend?: boolean;
  formatValue?: (value: number) => string;
};

function BarChart({
  data,
  title,
  description,
  max,
  className,
  showLegend = false,
  formatValue = (v) => String(v),
}: BarChartProps) {
  const peak = max ?? Math.max(1, ...data.map((d) => d.value));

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
      <ChartBody className="flex flex-col gap-3">
        {data.map((d, i) => {
          const token =
            typeof d.series === "string"
              ? d.series
              : seriesToken(d.series ?? i);
          const pct = Math.min(100, (d.value / peak) * 100);
          return (
            <div key={d.label} className="flex flex-col gap-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-sans text-xs font-medium uppercase tracking-label text-muted-foreground">
                  {d.label}
                </span>
                <span className="font-mono text-xs uppercase tracking-button text-foreground">
                  {formatValue(d.value)}
                </span>
              </div>
              <svg
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
                className="h-3 w-full border border-border bg-background"
                aria-hidden
              >
                <rect
                  x={0}
                  y={0}
                  width={pct}
                  height={12}
                  className={cn(
                    "fill-current transition-[width] duration-300",
                    chartSeriesClass[token],
                  )}
                  shapeRendering="crispEdges"
                />
              </svg>
            </div>
          );
        })}
      </ChartBody>
      {showLegend ? (
        <ChartLegend
          items={data.map((d, i) => ({
            label: d.label,
            series: d.series ?? i,
          }))}
        />
      ) : null}
    </ChartFrame>
  );
}

export { BarChart };

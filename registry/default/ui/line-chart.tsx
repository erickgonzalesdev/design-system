import * as React from "react";
import {
  ChartBody,
  ChartDescription,
  ChartFrame,
  ChartHeader,
  ChartLegend,
  ChartTitle,
  chartSeriesClass,
  extent,
  scaleLinear,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";

export type LineChartSeries = {
  id: string;
  label: string;
  data: number[];
  series?: ChartSeriesToken | number;
};

export type LineChartProps = {
  series: LineChartSeries[];
  labels?: string[];
  title?: string;
  description?: string;
  className?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
};

function LineChart({
  series,
  labels,
  title,
  description,
  className,
  height = 160,
  showGrid = true,
  showLegend = true,
}: LineChartProps) {
  const w = 320;
  const h = height;
  const padL = 28;
  const padR = 8;
  const padT = 10;
  const padB = 22;

  const allValues = series.flatMap((s) => s.data);
  const { min, max } = extent(allValues, 0.06);
  const len = Math.max(1, ...series.map((s) => s.data.length));
  const xDomain: [number, number] = [0, Math.max(len - 1, 1)];
  const yDomain: [number, number] = [min, max];
  const xRange: [number, number] = [padL, w - padR];
  const yRange: [number, number] = [h - padB, padT];

  const gridYs = [0, 0.25, 0.5, 0.75, 1].map(
    (t) => padT + t * (h - padB - padT),
  );

  const yTicks = [min, (min + max) / 2, max];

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
      <ChartBody className="pt-3">
        <svg
          data-slot="line-chart"
          viewBox={`0 0 ${w} ${h}`}
          role="img"
          aria-label={title ?? "Line chart"}
          className="h-auto w-full"
        >
          {showGrid
            ? gridYs.map((y) => (
                <line
                  key={y}
                  x1={padL}
                  x2={w - padR}
                  y1={y}
                  y2={y}
                  className="stroke-border"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))
            : null}

          {yTicks.map((tick) => {
            const y = scaleLinear(tick, yDomain, yRange);
            return (
              <text
                key={tick}
                x={padL - 6}
                y={y + 3}
                textAnchor="end"
                className="fill-muted-foreground font-mono text-[9px] uppercase"
              >
                {Math.round(tick)}
              </text>
            );
          })}

          {series.map((s, si) => {
            const token =
              typeof s.series === "string"
                ? s.series
                : seriesToken(s.series ?? si);
            const pts = s.data.map((v, i) => {
              const x = scaleLinear(i, xDomain, xRange);
              const y = scaleLinear(v, yDomain, yRange);
              return `${x},${y}`;
            });
            return (
              <g key={s.id} className={chartSeriesClass[token]}>
                <polyline
                  points={pts.join(" ")}
                  fill="none"
                  className="stroke-current"
                  strokeWidth={1.5}
                  vectorEffect="non-scaling-stroke"
                />
                {s.data.map((v, i) => {
                  const x = scaleLinear(i, xDomain, xRange);
                  const y = scaleLinear(v, yDomain, yRange);
                  return (
                    <circle
                      key={`${s.id}-${i}`}
                      cx={x}
                      cy={y}
                      r={2}
                      className="fill-current"
                    />
                  );
                })}
              </g>
            );
          })}

          {(labels ?? []).map((label, i) => {
            if (!label) return null;
            const x = scaleLinear(i, xDomain, xRange);
            return (
              <text
                key={`${label}-${i}`}
                x={x}
                y={h - 6}
                textAnchor="middle"
                className="fill-muted-foreground font-mono text-[9px] uppercase"
              >
                {label}
              </text>
            );
          })}
        </svg>
      </ChartBody>
      {showLegend ? (
        <ChartLegend
          items={series.map((s, i) => ({
            label: s.label,
            series: s.series ?? i,
          }))}
        />
      ) : null}
    </ChartFrame>
  );
}

export { LineChart };

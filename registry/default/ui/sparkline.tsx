import * as React from "react";
import {
  chartSeriesClass,
  chartStrokeProps,
  chartThickMarkClass,
  extent,
  scaleLinear,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";
import { cn } from "@/registry/default/lib/utils";

export type SparklineProps = Omit<React.ComponentProps<"div">, "children"> & {
  data: number[];
  series?: ChartSeriesToken | number;
  /** Fill under the line with a low-opacity series wash */
  area?: boolean;
  /**
   * Last-value mark. Rendered as an HTML square so stretching the SVG
   * (preserveAspectRatio=none) cannot turn it into a circle.
   */
  marker?: boolean;
};

function Sparkline({
  data,
  series = 0,
  area = false,
  marker = true,
  className,
  ...props
}: SparklineProps) {
  const token =
    typeof series === "string" ? series : seriesToken(series);
  const w = 120;
  const h = 32;
  const padX = 2;
  const padY = 3;
  const { min, max } = extent(data, 0.08);

  const points = data.map((v, i) => {
    const x = scaleLinear(i, [0, Math.max(data.length - 1, 1)], [padX, w - padX]);
    const y = scaleLinear(v, [min, max], [h - padY, padY]);
    return { x, y, v };
  });

  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath =
    points.length > 0
      ? `M ${points[0]!.x},${h - padY} L ${points
          .map((p) => `${p.x},${p.y}`)
          .join(" L ")} L ${points[points.length - 1]!.x},${h - padY} Z`
      : "";

  const last = points[points.length - 1];
  const markLeft = last ? `${(last.x / w) * 100}%` : "0%";
  const markTop = last ? `${(last.y / h) * 100}%` : "0%";

  return (
    <div
      data-slot="sparkline"
      className={cn(
        "relative h-8 w-full",
        chartSeriesClass[token],
        className,
      )}
      {...props}
    >
      <svg
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="none"
        role="img"
        aria-label="Sparkline"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        {area && areaPath ? (
          <path d={areaPath} className="fill-current opacity-10" />
        ) : null}
        {points.length > 1 ? (
          <polyline
            points={line}
            className="stroke-current"
            strokeWidth={1}
            {...chartStrokeProps}
          />
        ) : null}
      </svg>
      {marker && last ? (
        <span
          data-slot="chart-mark"
          aria-hidden
          className={cn(
            "pointer-events-none absolute size-1.5 -translate-x-1/2 -translate-y-1/2",
            chartThickMarkClass,
          )}
          style={{ left: markLeft, top: markTop }}
        />
      ) : null}
    </div>
  );
}

export { Sparkline };

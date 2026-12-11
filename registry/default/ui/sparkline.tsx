import * as React from "react";
import {
  chartSeriesClass,
  extent,
  scaleLinear,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";
import { cn } from "@/registry/default/lib/utils";

export type SparklineProps = Omit<React.ComponentProps<"svg">, "children"> & {
  data: number[];
  series?: ChartSeriesToken | number;
  /** Fill under the line with a low-opacity series wash */
  area?: boolean;
  /** Show last-value marker */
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
  const padX = 1;
  const padY = 2;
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

  return (
    <svg
      data-slot="sparkline"
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Sparkline"
      className={cn(
        "h-8 w-full overflow-visible",
        chartSeriesClass[token],
        className,
      )}
      {...props}
    >
      {area && areaPath ? (
        <path d={areaPath} className="fill-current opacity-20" />
      ) : null}
      {points.length > 1 ? (
        <polyline
          points={line}
          fill="none"
          className="stroke-current"
          strokeWidth={1.25}
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
      {marker && last ? (
        <circle
          cx={last.x}
          cy={last.y}
          r={2}
          className="fill-current"
        />
      ) : null}
    </svg>
  );
}

export { Sparkline };

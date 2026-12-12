import * as React from "react";
import {
  ChartBody,
  ChartDescription,
  ChartFrame,
  ChartHeader,
  ChartTitle,
  chartSeriesClass,
  chartThickMarkClass,
  seriesToken,
  type ChartSeriesToken,
} from "@/registry/default/ui/chart";
import { cn } from "@/registry/default/lib/utils";

export type TimelineEvent = {
  id: string;
  label: string;
  time: string;
  detail?: string;
  series?: ChartSeriesToken | number;
};

export type TimelineProps = {
  events: TimelineEvent[];
  title?: string;
  description?: string;
  className?: string;
};

function Timeline({
  events,
  title,
  description,
  className,
}: TimelineProps) {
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
      <ChartBody className="flex flex-col gap-0 p-0">
        <ol data-slot="timeline" className="flex flex-col">
          {events.map((event, i) => {
            const token =
              typeof event.series === "string"
                ? event.series
                : seriesToken(event.series ?? i);
            const last = i === events.length - 1;
            return (
              <li
                key={event.id}
                className="grid grid-cols-[12px_1fr] gap-3 py-3"
              >
                <div className="relative flex flex-col items-center">
                  <span
                    className={cn(
                      "mt-1 size-1.5 shrink-0",
                      chartThickMarkClass,
                      chartSeriesClass[token],
                    )}
                    aria-hidden
                  />
                  {!last ? (
                    <span
                      className="mt-1 w-px flex-1 bg-border"
                      aria-hidden
                    />
                  ) : null}
                </div>
                <div className={cn("flex flex-col gap-1", !last && "pb-1")}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans text-xs font-semibold uppercase tracking-label text-foreground">
                      {event.label}
                    </span>
                    <time className="font-mono text-xs uppercase tracking-button text-muted-foreground">
                      {event.time}
                    </time>
                  </div>
                  {event.detail ? (
                    <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
                      {event.detail}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </ChartBody>
    </ChartFrame>
  );
}

export { Timeline };

"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import { cn } from "@/registry/cockpit/lib/utils";

/**
 * Task progress — value band only (dim fill + outline), matching meter.
 * Track is structurally present for a11y but visually transparent.
 */
function Progress({
  className,
  value = 0,
  ...props
}: ProgressPrimitive.Root.Props) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    >
      <ProgressPrimitive.Track
        data-slot="progress-track"
        className="relative h-2.5 w-full overflow-hidden bg-transparent"
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="h-full border border-primary bg-primary/40 transition-[width]"
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}

export { Progress };

"use client";

import * as React from "react";
import { Badge } from "@/registry/cockpit/ui/badge";
import { Button } from "@/registry/cockpit/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/registry/cockpit/ui/card";
import { Label } from "@/registry/cockpit/ui/label";
import { Separator } from "@/registry/cockpit/ui/separator";
import { cn } from "@/registry/cockpit/lib/utils";

const DEFAULT_MODES = ["EDIT", "TRANSPORT", "SCOPE"] as const;

export type DemoStripProps = {
  modes?: readonly string[];
  className?: string;
};

export function DemoStrip({
  modes = DEFAULT_MODES,
  className,
}: DemoStripProps) {
  const [mode, setMode] = React.useState(modes[0] ?? "EDIT");
  const [armed, setArmed] = React.useState(false);
  const [frames, setFrames] = React.useState(0);

  return (
    <Card className={cn("w-full", className)} data-slot="demo-strip">
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Label variant="signal">Workstation</Label>
            <CardTitle>Demo strip · React + shadcn</CardTitle>
          </div>
          <Badge variant={armed ? "primary" : "outline"}>
            {armed ? "Armed" : "Safe"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-4">
          <div role="tablist" aria-label="Mode" className="flex flex-wrap gap-1">
            {modes.map((m) => {
              const selected = m === mode;
              return (
                <Button
                  key={m}
                  role="tab"
                  aria-selected={selected}
                  size="sm"
                  variant={selected ? "primary" : "ghost"}
                  onClick={() => setMode(m)}
                >
                  {m}
                </Button>
              );
            })}
          </div>

          <Separator />

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <Label variant="muted">Mode</Label>
              <span className="font-mono text-xs uppercase tracking-button text-foreground">
                {mode}
              </span>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <Label variant="muted">Frames</Label>
              <span className="font-mono text-xs uppercase tracking-button text-primary">
                {String(frames).padStart(3, "0")}
              </span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          variant={armed ? "destructive" : "secondary"}
          size="sm"
          onClick={() => setArmed((v) => !v)}
        >
          {armed ? "Disarm" : "Arm"}
        </Button>
        <Button
          variant="primary"
          size="sm"
          disabled={!armed}
          onClick={() => setFrames((n) => n + 1)}
        >
          Capture
        </Button>
      </CardFooter>
    </Card>
  );
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { VizPanel } from "@/components/viz-panel";
import { getSessionUser } from "@/lib/auth";

export default async function ConsolePage() {
  const user = await getSessionUser();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Label variant="signal">Console</Label>
        <h1 className="text-xl font-semibold uppercase tracking-button">
          Instrument panel
        </h1>
        <p className="text-xs text-muted-foreground">
          Optional dense ops surface for {user?.email}. Visualization atoms —
          sparks, meters, charts, timeline, heat strip — stay on the HCI canvas.
        </p>
      </div>

      <VizPanel />

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-label">
            Quick actions
          </CardTitle>
          <CardDescription>
            Dense instrument chrome — borders over fills, amber for signal.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button size="sm" variant="primary">
            Arm capture
          </Button>
          <Button size="sm" variant="secondary">
            Sync registry
          </Button>
          <Button size="sm" variant="ghost">
            Export log
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

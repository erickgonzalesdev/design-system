import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { getSessionUser } from "@/lib/auth";

const metrics = [
  { label: "Active sessions", value: "128", delta: "+4.2%" },
  { label: "Capture rate", value: "99.1%", delta: "+0.3%" },
  { label: "Faults", value: "2", delta: "−1" },
  { label: "Latency p95", value: "42ms", delta: "−6ms" },
] as const;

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
          Optional dense ops surface for {user?.email}. Keep product UX in
          Workspace; use Console when you need workstation metrics.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.label}>
            <CardHeader>
              <Label variant="muted">{m.label}</Label>
              <CardTitle className="text-2xl tracking-tight">
                {m.value}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="outline">{m.delta}</Badge>
            </CardContent>
          </Card>
        ))}
      </div>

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

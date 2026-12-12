import { Button } from "@/components/ui/button";
import { VizPanel } from "@/components/viz-panel";
import { getSessionUser } from "@/lib/auth";

export default async function ConsolePage() {
  const user = await getSessionUser();

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Console
        </p>
        <h1 className="text-2xl font-normal tracking-tight text-foreground">
          Instrument panel
        </h1>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Optional dense ops surface for {user?.email}. Visualization atoms stay
          on the HCI canvas — type first, color in the series.
        </p>
      </div>

      <VizPanel />

      <div className="flex flex-col gap-3">
        <h2 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Quick actions
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="primary">
            Arm capture
          </Button>
          <Button size="sm" variant="secondary">
            Sync registry
          </Button>
          <Button size="sm" variant="ghost">
            Export log
          </Button>
        </div>
      </div>
    </div>
  );
}

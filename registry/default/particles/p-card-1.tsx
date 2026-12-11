import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card";
import { Label } from "@/registry/default/ui/label";

export default function Particle() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex-row items-center justify-between gap-3 space-y-0">
        <div className="flex flex-col gap-1">
          <Label variant="signal">Channel</Label>
          <CardTitle className="text-xs uppercase tracking-label">
            CH-A · Lock
          </CardTitle>
        </div>
        <Badge variant="success">Live</Badge>
      </CardHeader>
      <CardContent>
        <p className="font-mono text-xs uppercase tracking-button text-muted-foreground">
          −12.4 dB · 48 kHz · 24-bit
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm" variant="ghost">
          Mute
        </Button>
        <Button size="sm" variant="primary">
          Solo
        </Button>
      </CardFooter>
    </Card>
  );
}

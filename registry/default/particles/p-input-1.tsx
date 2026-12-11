import { Input } from "@/registry/default/ui/input";
import { Label } from "@/registry/default/ui/label";

export default function Particle() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-1">
      <Label htmlFor="hci-particle-channel">Channel ID</Label>
      <Input id="hci-particle-channel" defaultValue="CH-A · -12.4 dB" />
    </div>
  );
}

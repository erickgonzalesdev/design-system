import { Icon } from "@/registry/cockpit/ui/icon";

export default function Particle() {
  return (
    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-foreground">
      <Icon name="check" />
      <Icon name="close" />
      <Icon name="expand" />
      <Icon name="next" />
      <Icon name="right" />
      <Icon name="mark" />
      <Icon name="menu" />
      <Icon name="warn" label="Warning" className="text-chart-3" />
    </div>
  );
}

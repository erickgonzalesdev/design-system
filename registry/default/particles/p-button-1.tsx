import { Button } from "@/registry/default/ui/button";

export default function Particle() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm">Default</Button>
      <Button size="sm" variant="primary">
        Primary
      </Button>
      <Button size="sm" variant="ghost">
        Ghost
      </Button>
      <Button size="sm" variant="destructive">
        Destroy
      </Button>
    </div>
  );
}

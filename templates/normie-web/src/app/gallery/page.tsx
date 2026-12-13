import { Button } from "@/components/ui/button";

const swatches = [
  ["background", "oklch(0.145 0 0)"],
  ["foreground", "oklch(0.985 0 0)"],
  ["card", "oklch(0.205 0 0)"],
  ["muted", "oklch(0.269 0 0)"],
  ["border", "oklch(1 0 0 / 10%)"],
  ["ring", "oklch(0.556 0 0)"],
  ["primary", "oklch(0.922 0 0)"],
  ["destructive", "oklch(0.704 0.191 22.216)"],
] as const;

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        Gallery · dark Neutral
      </p>
      <h1 className="font-heading mt-2 text-3xl font-medium tracking-tight">
        Normie tokens
      </h1>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        Scaffold gallery for preset{" "}
        <code className="font-mono text-foreground">buFzo9A</code> — expand as
        atoms land in{" "}
        <code className="font-mono text-foreground">registry/normie</code>.
      </p>

      <h2 className="mt-10 text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Palette · dark
      </h2>
      <ul className="mt-4 flex flex-col gap-2">
        {swatches.map(([name, value]) => (
          <li key={name} className="flex items-center gap-3 text-sm">
            <span
              className="size-4 shrink-0 border border-border"
              style={{ background: value }}
              aria-hidden
            />
            <span>{name}</span>
            <span className="font-mono text-xs text-muted-foreground">
              {value}
            </span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Controls · Lyra
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </div>
    </main>
  );
}

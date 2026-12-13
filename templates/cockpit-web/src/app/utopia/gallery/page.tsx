import { Button } from "@/systems/utopia/ui/button";
import { MarginNote } from "@/systems/utopia/ui/margin-note";

const swatches = [
  ["canvas", "#fffff8"],
  ["ink", "#111111"],
  ["mute", "#666666"],
  ["rule", "#cccccc"],
  ["highlight", "#e41a1c"],
  ["data-1", "#4e79a7"],
  ["data-2", "#f28e2b"],
  ["data-3", "#e41a1c"],
  ["data-4", "#76b7b2"],
] as const;

export default function UtopiaGalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-8 py-16 md:px-16">
      <p className="font-sans text-xs tracking-wide text-muted-foreground">
        Gallery
      </p>
      <h1 className="mt-3 font-serif text-4xl leading-none">Utopia tokens</h1>
      <p className="mt-4 max-w-xl font-serif leading-relaxed text-muted-foreground">
        Scaffold gallery — expand as atoms land in{" "}
        <code className="font-mono text-sm">registry/utopia</code>.
        <MarginNote>Paper never pure white; ink never pure black.</MarginNote>
      </p>

      <h2 className="mt-12 font-serif text-2xl">Palette</h2>
      <ul className="mt-4 flex max-w-md flex-col gap-2">
        {swatches.map(([name, value]) => (
          <li key={name} className="flex items-center gap-3 font-sans text-sm">
            <span
              className="size-4 shrink-0 border border-border"
              style={{ background: value }}
              aria-hidden
            />
            <span className="text-foreground">{name}</span>
            <span className="text-muted-foreground">{value}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-serif text-2xl">Controls</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Danger</Button>
      </div>
    </main>
  );
}

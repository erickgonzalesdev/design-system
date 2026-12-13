import { Button } from "@/components/ui/button";

const swatches = [
  ["background", "#fafafa"],
  ["foreground", "#171717"],
  ["card", "#ffffff"],
  ["muted", "#f2f2f2"],
  ["border", "#ebebeb"],
  ["ring", "#006bff"],
  ["primary", "#171717"],
  ["destructive", "#dc2626"],
] as const;

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        Gallery
      </p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">Normie tokens</h1>
      <p className="mt-3 max-w-xl text-sm text-muted-foreground">
        Scaffold gallery — expand as atoms land in{" "}
        <code className="text-foreground">registry/normie</code>.
      </p>

      <h2 className="mt-10 text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Palette · light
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
            <span className="text-muted-foreground">{value}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-sm font-medium uppercase tracking-wide text-muted-foreground">
        Controls
      </h2>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
    </main>
  );
}

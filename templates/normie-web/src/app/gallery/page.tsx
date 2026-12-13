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

const semantic = [
  ["link", "#0070f3"],
  ["link-deep", "#0761d1"],
  ["warning", "#f5a623"],
  ["error", "#ee0000"],
] as const;

const typeSteps = [
  ["display-xl", "text-display-xl font-semibold tracking-display-xl"],
  ["display-lg", "text-display-lg font-semibold tracking-display-lg"],
  ["display-md", "text-display-md font-semibold tracking-display-md"],
  ["body-sm", "text-sm tracking-body-sm leading-5"],
  ["caption-mono", "font-mono text-xs leading-4"],
] as const;

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-3xl px-normie-lg py-normie-4xl">
      <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Gallery · dark Neutral · buFzo9A
      </p>
      <h1 className="mt-normie-xs text-display-lg font-semibold tracking-display-lg">
        Normie tokens
      </h1>
      <p className="mt-normie-sm max-w-xl text-sm text-muted-foreground">
        Preset chrome stays Neutral/Lyra/radius&nbsp;0. Geist craft adds type,
        4px spacing, and meaning-only color — see{" "}
        <code className="font-mono text-foreground">systems/normie/DESIGN.md</code>.
      </p>

      <h2 className="mt-normie-xl font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Palette · dark (preset)
      </h2>
      <ul className="mt-normie-md flex flex-col gap-normie-xs">
        {swatches.map(([name, value]) => (
          <li key={name} className="flex items-center gap-normie-sm text-sm">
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

      <h2 className="mt-normie-xl font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Semantic · Geist (additive)
      </h2>
      <p className="mt-normie-xs text-sm text-muted-foreground">
        Links and status only — never primary chrome.{" "}
        <a
          className="text-normie-link underline-offset-4 hover:underline"
          href="https://vercel.com/geist/introduction"
        >
          Geist introduction
        </a>
      </p>
      <ul className="mt-normie-md flex flex-col gap-normie-xs">
        {semantic.map(([name, value]) => (
          <li key={name} className="flex items-center gap-normie-sm text-sm">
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

      <h2 className="mt-normie-xl font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Type · Geist craft
      </h2>
      <ul className="mt-normie-md flex flex-col gap-normie-md">
        {typeSteps.map(([name, className]) => (
          <li key={name}>
            <p className="font-mono text-xs text-muted-foreground">{name}</p>
            <p className={className}>Build and deploy.</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-normie-xl font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Controls · Lyra
      </h2>
      <div className="mt-normie-md flex flex-wrap gap-normie-xs">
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

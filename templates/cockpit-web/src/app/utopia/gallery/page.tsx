import { Badge } from "@/systems/utopia/ui/badge";
import { Button } from "@/systems/utopia/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/systems/utopia/ui/card";
import { Input } from "@/systems/utopia/ui/input";
import { Label } from "@/systems/utopia/ui/label";
import { MarginNote } from "@/systems/utopia/ui/margin-note";
import { Separator } from "@/systems/utopia/ui/separator";
import { Textarea } from "@/systems/utopia/ui/textarea";

const palette = [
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

const nav = [
  { href: "#tokens", label: "Tokens" },
  { href: "#controls", label: "Controls" },
  { href: "#forms", label: "Forms" },
  { href: "#workspace", label: "Workspace" },
  { href: "#rules", label: "Rules" },
] as const;

export default function UtopiaGalleryPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-8 md:px-16">
      <nav
        className="flex flex-wrap gap-1 border-b border-border py-3"
        aria-label="Gallery sections"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-2 py-1.5 font-sans text-xs tracking-wide text-muted-foreground hover:text-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section className="flex flex-col gap-4 py-14 md:py-20">
        <p className="font-sans text-xs tracking-wide text-muted-foreground">
          Live demo · Utopia
        </p>
        <h1 className="max-w-xl font-serif text-4xl leading-none md:text-5xl">
          Quiet instruments for clear thought
        </h1>
        <p className="max-w-xl font-serif text-lg leading-relaxed text-muted-foreground">
          Cream paper, serif measure, margin notes, gray-first charts. This
          gallery is the Utopia template representing itself — same tokens and
          atoms as the registry.
          <MarginNote>
            Not costume academia. Prefer restraint over ornament.
          </MarginNote>
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="#workspace">
            <Button type="button">Open workspace</Button>
          </a>
          <a href="#tokens">
            <Button type="button" variant="ghost">
              Browse tokens
            </Button>
          </a>
        </div>
      </section>

      <Separator />

      <section id="tokens" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-xs tracking-wide text-muted-foreground">
            Tokens
          </p>
          <h2 className="font-serif text-2xl italic">Palette</h2>
          <p className="max-w-lg font-serif text-sm text-muted-foreground">
            Paper never pure white; ink never pure black. Data hues stay quiet
            until a mark needs them.
          </p>
        </div>
        <ul className="grid max-w-2xl gap-3 sm:grid-cols-2">
          {palette.map(([name, value]) => (
            <li key={name} className="flex items-center gap-3 font-sans text-sm">
              <span
                className="size-4 shrink-0 border border-border"
                style={{ background: value }}
                aria-hidden
              />
              <span className="min-w-20 text-foreground">{name}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {value}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <section id="controls" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-xs tracking-wide text-muted-foreground">
            Controls
          </p>
          <h2 className="font-serif text-2xl italic">Buttons & badges</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Danger</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Figure 1</Badge>
          <Badge>Note</Badge>
          <Badge>Draft</Badge>
        </div>
      </section>

      <Separator />

      <section id="forms" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-xs tracking-wide text-muted-foreground">
            Forms
          </p>
          <h2 className="font-serif text-2xl italic">Fields</h2>
        </div>
        <div className="grid max-w-xl gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="utopia-title">Title</Label>
            <Input id="utopia-title" defaultValue="On graphical excellence" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="utopia-note">Margin note</Label>
            <Textarea
              id="utopia-note"
              defaultValue="Show the data. Induce the viewer to think about the substance."
            />
          </div>
        </div>
      </section>

      <Separator />

      <section id="workspace" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-sans text-xs tracking-wide text-muted-foreground">
            Workspace
          </p>
          <h2 className="font-serif text-2xl italic">Reading desk</h2>
          <p className="max-w-lg font-serif text-sm text-muted-foreground">
            A sample product surface in Utopia — notes, citation, and actions.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card>
            <CardHeader>
              <CardTitle>Session notes</CardTitle>
              <CardDescription>
                Serif body, hairline rules, no soft chrome.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="font-serif text-base leading-relaxed">
                Graphical excellence is nearly always multivariate — and almost
                never decorative. Prefer denser ink where meaning lives.
                <MarginNote>Tufte, The Visual Display…</MarginNote>
              </p>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="utopia-cite">Citation</Label>
                <Input id="utopia-cite" placeholder="Author, title, year" />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="button">Save note</Button>
              <Button type="button" variant="ghost">
                Export
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>At a glance</CardTitle>
              <CardDescription>Gray-first series, no neon.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 font-sans text-sm">
              {[
                ["Observations", "128"],
                ["Figures", "6"],
                ["Margin density", "High"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-4 border-b border-border pb-2 last:border-0"
                >
                  <span className="text-muted-foreground">{k}</span>
                  <span className="font-mono text-foreground">{v}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      <section id="rules" className="scroll-mt-8 flex flex-col gap-4 py-12 pb-20">
        <p className="font-sans text-xs tracking-wide text-muted-foreground">
          Rules
        </p>
        <h2 className="font-serif text-2xl italic">Non-negotiables</h2>
        <ul className="flex max-w-lg flex-col gap-2 font-serif text-sm text-muted-foreground">
          <li>Cream canvas `#fffff8`, not pure white</li>
          <li>Serif for narrative; sans for chrome labels</li>
          <li>Radius 0 · hairlines over boxes</li>
          <li>Charts keep their ink — gray first</li>
          <li>
            Registry path:{" "}
            <code className="font-mono text-foreground">systems/utopia</code>
          </li>
        </ul>
      </section>
    </div>
  );
}

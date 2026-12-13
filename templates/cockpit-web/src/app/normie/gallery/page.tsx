import { Badge } from "@/systems/normie/ui/badge";
import { Button } from "@/systems/normie/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/systems/normie/ui/card";
import { Input } from "@/systems/normie/ui/input";
import { Label } from "@/systems/normie/ui/label";
import { Separator } from "@/systems/normie/ui/separator";
import { Textarea } from "@/systems/normie/ui/textarea";

const palette = [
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
  {
    name: "display-xl",
    className: "text-4xl font-semibold tracking-[-0.05em] leading-none sm:text-5xl",
  },
  {
    name: "display-lg",
    className: "text-3xl font-semibold tracking-[-0.04em] leading-tight",
  },
  {
    name: "display-md",
    className: "text-2xl font-semibold tracking-[-0.03em] leading-snug",
  },
  { name: "body-sm", className: "text-sm tracking-[-0.01em] leading-5" },
  { name: "caption-mono", className: "font-mono text-xs leading-4" },
] as const;

const nav = [
  { href: "#tokens", label: "Tokens" },
  { href: "#type", label: "Type" },
  { href: "#controls", label: "Controls" },
  { href: "#forms", label: "Forms" },
  { href: "#workspace", label: "Workspace" },
  { href: "#rules", label: "Rules" },
] as const;

export default function NormieGalleryPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      <nav
        className="flex flex-wrap gap-1 border-b border-border py-3"
        aria-label="Gallery sections"
      >
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="px-2 py-1.5 font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <section className="flex flex-col gap-4 py-14 md:py-20">
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          Live demo · Normie · buFzo9A
        </p>
        <h1 className="max-w-xl text-4xl font-semibold tracking-[-0.05em] leading-none text-foreground sm:text-5xl">
          The default app, sharpened.
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Lyra + Neutral + Geist, radius&nbsp;0. This gallery is the Normie
          template representing itself — tokens, Lyra controls, and a sample
          product workspace.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <a href="#workspace">
            <Button type="button">Open workspace</Button>
          </a>
          <a href="#tokens">
            <Button type="button" variant="outline">
              Browse tokens
            </Button>
          </a>
        </div>
      </section>

      <Separator />

      <section id="tokens" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Tokens
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">
            Palette · dark Neutral
          </h2>
          <p className="max-w-lg text-sm text-muted-foreground">
            Preset chrome stays Neutral. Semantic link/status color is additive
            — never primary.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              Preset
            </h3>
            <ul className="flex flex-col gap-2">
              {palette.map(([name, value]) => (
                <li key={name} className="flex items-center gap-3 text-sm">
                  <span
                    className="size-4 shrink-0 border border-border"
                    style={{ background: value }}
                    aria-hidden
                  />
                  <span className="min-w-24 shrink-0">{name}</span>
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
              Semantic · Geist
            </h3>
            <ul className="flex flex-col gap-2">
              {semantic.map(([name, value]) => (
                <li key={name} className="flex items-center gap-3 text-sm">
                  <span
                    className="size-4 shrink-0 border border-border"
                    style={{ background: value }}
                    aria-hidden
                  />
                  <span className="min-w-24 shrink-0">{name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
            <a
              className="text-sm text-normie-link underline-offset-4 hover:underline"
              href="https://vercel.com/geist/introduction"
            >
              Geist introduction
            </a>
          </div>
        </div>
      </section>

      <Separator />

      <section id="type" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Type
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Geist craft</h2>
          <p className="max-w-lg text-sm text-muted-foreground">
            Weights 400–600. Negative tracking on display. Mono for technical
            eyebrows only.
          </p>
        </div>
        <ul className="flex flex-col gap-6">
          {typeSteps.map(({ name, className }) => (
            <li key={name} className="flex flex-col gap-1.5">
              <p className="font-mono text-xs text-muted-foreground">{name}</p>
              <p className={className}>Build and deploy.</p>
            </li>
          ))}
        </ul>
      </section>

      <Separator />

      <section id="controls" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Controls
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Lyra</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </section>

      <Separator />

      <section id="forms" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Forms
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">Fields</h2>
        </div>
        <div className="grid max-w-md gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="normie-email">Email</Label>
            <Input
              id="normie-email"
              type="email"
              defaultValue="you@company.com"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="normie-note">Notes</Label>
            <Textarea
              id="normie-note"
              defaultValue="Radius 0. Geist. Neutral charts."
            />
          </div>
        </div>
      </section>

      <Separator />

      <section id="workspace" className="scroll-mt-8 flex flex-col gap-6 py-12">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
            Workspace
          </p>
          <h2 className="text-2xl font-semibold tracking-tight">
            Account settings
          </h2>
          <p className="max-w-lg text-sm text-muted-foreground">
            Sample product surface — ordinary app chrome in Normie.
          </p>
        </div>
        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>Profile</CardTitle>
                <Badge variant="outline">buFzo9A</Badge>
              </div>
              <CardDescription>
                Sharp corners, Neutral surfaces, Geist type.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="normie-name">Display name</Label>
                <Input id="normie-name" defaultValue="Alex Rivera" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="normie-team">Team</Label>
                <Input id="normie-team" defaultValue="Platform" />
              </div>
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <Label htmlFor="normie-bio">Bio</Label>
                <Textarea
                  id="normie-bio"
                  defaultValue="Building the default good web app."
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="button">Save changes</Button>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
              <CardDescription>Ordinary settings density.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              {[
                ["Password", "Last changed 12d ago"],
                ["2FA", "Enabled"],
                ["Sessions", "3 active"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-4 border-b border-border pb-2 last:border-0"
                >
                  <span>{k}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {v}
                  </span>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button type="button" variant="secondary">
                Manage sessions
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      <Separator />

      <section id="rules" className="scroll-mt-8 flex flex-col gap-4 py-12 pb-20">
        <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
          Rules
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">
          Non-negotiables
        </h2>
        <ul className="flex max-w-lg flex-col gap-2 text-sm text-muted-foreground">
          <li>Locked preset buFzo9A — Lyra, Neutral, Geist, radius 0</li>
          <li>Phosphor when icons appear; never soft radius / pills</li>
          <li>Color for meaning only — not primary chrome</li>
          <li>
            Registry path:{" "}
            <code className="font-mono text-foreground">systems/normie</code>
          </li>
        </ul>
      </section>
    </div>
  );
}

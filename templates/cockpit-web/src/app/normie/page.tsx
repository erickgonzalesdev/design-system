import Link from "next/link";
import { Button } from "@/systems/normie/ui/button";

export default function NormieHomePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Normie · buFzo9A + Geist craft
      </p>
      <h1 className="text-4xl font-semibold tracking-[-0.05em] leading-none text-foreground sm:text-5xl">
        The default app, sharpened.
      </h1>
      <p className="max-w-xl text-base text-muted-foreground">
        Locked Lyra / Neutral / radius&nbsp;0 preset, with Geist type scale and
        meaning-only color. Open the gallery for tokens, controls, and a sample
        workspace.
      </p>
      <div className="flex flex-wrap gap-2">
        <Link href="/normie/gallery">
          <Button type="button">Open gallery</Button>
        </Link>
        <Link href="/normie/gallery#workspace">
          <Button type="button" variant="outline">
            Workspace demo
          </Button>
        </Link>
      </div>
    </main>
  );
}

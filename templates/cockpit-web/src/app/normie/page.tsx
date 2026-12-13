import Link from "next/link";
import { Button } from "@/systems/normie/ui/button";

export default function NormieHomePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center gap-normie-lg px-normie-lg py-normie-4xl">
      <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
        Normie · buFzo9A + Geist craft
      </p>
      <h1 className="text-display-xl font-semibold tracking-display-xl text-foreground">
        The default app, sharpened.
      </h1>
      <p className="max-w-xl text-base text-muted-foreground">
        Locked Lyra / Neutral / radius&nbsp;0 preset, with Geist type scale,
        4px spacing, and meaning-only color from{" "}
        <a
          className="text-normie-link underline-offset-4 hover:underline"
          href="https://vercel.com/geist/introduction"
        >
          Geist
        </a>
        .
      </p>
      <div className="flex flex-wrap gap-normie-xs">
        <Link href="/normie/gallery">
          <Button type="button">Open gallery</Button>
        </Link>
        <Link href="/normie/gallery">
          <Button type="button" variant="outline">
            Tokens
          </Button>
        </Link>
      </div>
    </main>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-16">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        Normie · buFzo9A
      </p>
      <h1 className="font-heading text-4xl font-medium tracking-tight text-foreground">
        The default app, sharpened
      </h1>
      <p className="max-w-xl text-base text-muted-foreground">
        shadcn Lyra + Neutral + Geist — familiar product chrome with radius&nbsp;0
        and Phosphor icons. Ordinary on purpose.
      </p>
      <div className="flex flex-wrap gap-2">
        <Link href="/gallery">
          <Button type="button">Open gallery</Button>
        </Link>
        <Link href="/gallery">
          <Button type="button" variant="outline">
            Tokens
          </Button>
        </Link>
      </div>
    </main>
  );
}

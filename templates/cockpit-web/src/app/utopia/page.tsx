import Link from "next/link";
import { Button } from "@/systems/utopia/ui/button";
import { MarginNote } from "@/systems/utopia/ui/margin-note";

export default function UtopiaHomePage() {
  return (
    <main className="mx-auto max-w-5xl px-8 py-16 md:px-16 md:py-24">
      <p className="font-sans text-xs tracking-wide text-muted-foreground">
        Utopia · UI system
      </p>
      <h1 className="mt-4 max-w-md font-serif text-5xl leading-none text-foreground">
        Quiet instruments for clear thought
      </h1>
      <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-foreground">
        A finished shadcn system inspired by Tufte’s handouts and scholastic
        calm — cream paper, serif measure, margin notes, and charts that keep
        their ink.
        <MarginNote>
          Not costume academia. Prefer restraint over ornament.
        </MarginNote>
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/utopia/gallery">
          <Button type="button">Open gallery</Button>
        </Link>
        <Link href="/utopia/gallery#workspace">
          <Button type="button" variant="ghost">
            Workspace demo
          </Button>
        </Link>
      </div>
    </main>
  );
}

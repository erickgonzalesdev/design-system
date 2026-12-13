import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { getSessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

export default async function WorkspacePage() {
  const user = await getSessionUser();

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Workspace
        </p>
        <h1 className="text-2xl font-normal tracking-tight text-foreground">
          Home
        </h1>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Signed-in product surface for {user?.email}. Default web-app home —
          not an admin panel.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-sm font-medium text-foreground">Continue</h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Jump into recent work or open the denser instrument console.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/sessions"
              className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
            >
              View sessions
            </Link>
            <Link
              href="/console"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              Open console
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-foreground">Account</h2>
          <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Mode · {user?.mode ?? "unknown"}
          </p>
          <Link
            href="/settings"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "w-fit",
            )}
          >
            Settings
          </Link>
        </div>
      </div>
    </div>
  );
}

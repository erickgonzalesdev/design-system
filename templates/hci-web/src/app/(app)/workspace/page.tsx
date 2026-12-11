import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { getSessionUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

export default async function WorkspacePage() {
  const user = await getSessionUser();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Label variant="signal">Workspace</Label>
        <h1 className="text-xl font-semibold uppercase tracking-button">
          Home
        </h1>
        <p className="text-xs text-muted-foreground">
          Signed-in product surface for {user?.email}. Use this as the default
          web-app home — not an admin panel.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-xs uppercase tracking-label">
              Continue
            </CardTitle>
            <CardDescription>
              Jump into recent work or open the denser instrument console.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Link
              href="/sessions"
              className={cn(buttonVariants({ variant: "primary", size: "sm" }))}
            >
              View sessions
            </Link>
            <Link
              href="/console"
              className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
            >
              Open console
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-xs uppercase tracking-label">
              Account
            </CardTitle>
            <CardDescription>Auth mode and profile shortcuts.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Badge variant={user?.mode === "sample" ? "warning" : "success"}>
              {user?.mode ?? "unknown"}
            </Badge>
            <Link
              href="/settings"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-fit")}
            >
              Settings
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

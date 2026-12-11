import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "./_components/login-form";
import { getSessionUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

export default async function LoginPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  const sample = !isSupabaseConfigured();

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="flex w-full max-w-sm flex-col gap-6 border border-border p-6">
        <div className="flex flex-col gap-2">
          <Label variant="signal">HCI Admin</Label>
          <h1 className="text-lg font-semibold uppercase tracking-label">
            Sign in
          </h1>
          <p className="text-xs text-muted-foreground">
            Next.js · Supabase · Vercel · HCI shadcn theme
          </p>
          {sample ? (
            <Badge variant="warning">Sample mode · no Supabase env</Badge>
          ) : (
            <Badge variant="success">Supabase auth</Badge>
          )}
        </div>
        <LoginForm sampleMode={sample} />
        <p className="text-xs text-muted-foreground">
          No account?{" "}
          <Link href="/signup" className="text-primary underline-offset-2 hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}

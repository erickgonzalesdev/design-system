import Link from "next/link";
import { redirect } from "next/navigation";
import { SignupForm } from "./_components/signup-form";
import { getSessionUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  const sample = !isSupabaseConfigured();

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="flex w-full max-w-sm flex-col gap-6 border border-border p-6">
        <div className="flex flex-col gap-2">
          <Label variant="signal">HCI Admin</Label>
          <h1 className="text-lg font-semibold uppercase tracking-label">
            Create account
          </h1>
          {sample ? (
            <Badge variant="warning">Sample mode · use Sign in instead</Badge>
          ) : (
            <Badge variant="outline">Supabase email signup</Badge>
          )}
        </div>
        <SignupForm sampleMode={sample} />
        <p className="text-xs text-muted-foreground">
          Already registered?{" "}
          <Link href="/login" className="text-primary underline-offset-2 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

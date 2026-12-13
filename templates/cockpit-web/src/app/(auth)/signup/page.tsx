import Link from "next/link";
import { redirect } from "next/navigation";
import { SignupForm } from "./_components/signup-form";
import { getSessionUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function SignupPage() {
  const user = await getSessionUser();
  if (user) redirect("/workspace");

  const sample = !isSupabaseConfigured();

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            HCI Web
          </p>
          <h1 className="text-2xl font-normal tracking-tight text-foreground">
            Create account
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {sample
              ? "Sample mode — use Sign in instead."
              : "Supabase email signup."}
          </p>
        </div>
        <SignupForm sampleMode={sample} />
        <p className="text-sm text-muted-foreground">
          Already registered?{" "}
          <Link
            href="/login"
            className="text-foreground underline-offset-2 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "./_components/login-form";
import { getSessionUser } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function LoginPage() {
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
            Sign in
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {sample
              ? "Sample mode — no Supabase env configured."
              : "Supabase auth."}
          </p>
        </div>
        <LoginForm sampleMode={sample} />
        <p className="text-sm text-muted-foreground">
          No account?{" "}
          <Link
            href="/signup"
            className="text-foreground underline-offset-2 hover:underline"
          >
            Create one
          </Link>
        </p>
      </div>
    </main>
  );
}

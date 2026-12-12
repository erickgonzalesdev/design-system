import Link from "next/link";
import { redirect } from "next/navigation";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SignOutButton } from "@/components/layout/sign-out-button";
import { getSessionUser } from "@/lib/auth";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar email={user.email} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 items-center justify-between border-b border-border px-6">
          <div className="flex items-baseline gap-3">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-label text-muted-foreground transition-colors hover:text-foreground"
            >
              Site
            </Link>
            <span className="font-mono text-xs text-muted-foreground">
              {user.mode}
            </span>
          </div>
          <SignOutButton />
        </header>
        <main className="min-w-0 flex-1 overflow-auto px-6 py-8 md:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function SignOutButton() {
  const router = useRouter();

  async function onSignOut() {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      await supabase.auth.signOut();
    } else {
      await fetch("/api/sample-session", { method: "DELETE" });
    }
    router.push("/login");
    router.refresh();
  }

  return (
    <Button size="sm" variant="ghost" onClick={onSignOut}>
      Sign out
    </Button>
  );
}

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export type SessionUser = {
  id: string;
  email: string;
  mode: "supabase" | "sample";
};

const SAMPLE_COOKIE = "hci_sample_session";

export async function getSessionUser(): Promise<SessionUser | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    if (!supabase) return null;
    const { data } = await supabase.auth.getUser();
    if (!data.user?.email) return null;
    return {
      id: data.user.id,
      email: data.user.email,
      mode: "supabase",
    };
  }

  const jar = await cookies();
  if (jar.get(SAMPLE_COOKIE)?.value !== "1") return null;
  return {
    id: "sample-operator",
    email: "operator@hci.local",
    mode: "sample",
  };
}

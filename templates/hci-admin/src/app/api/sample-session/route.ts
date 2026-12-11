import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "@/lib/supabase/config";

const SAMPLE_COOKIE = "hci_sample_session";

export async function POST() {
  if (isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Sample mode disabled when Supabase is configured." },
      { status: 400 },
    );
  }

  const jar = await cookies();
  jar.set(SAMPLE_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const jar = await cookies();
  jar.delete(SAMPLE_COOKIE);
  return NextResponse.json({ ok: true });
}

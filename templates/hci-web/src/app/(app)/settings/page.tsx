import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function SettingsPage() {
  const supabase = isSupabaseConfigured();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Settings
        </p>
        <h1 className="text-2xl font-normal tracking-tight text-foreground">
          Environment
        </h1>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          Configure Supabase via `.env.local`. Without keys, sample mode uses a
          cookie session for local UI work.
        </p>
      </div>

      <div className="flex max-w-md flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Label>Mode</Label>
          <Input readOnly value={supabase ? "supabase" : "sample"} />
        </div>
        <div className="flex flex-col gap-1">
          <Label>NEXT_PUBLIC_SUPABASE_URL</Label>
          <Input
            readOnly
            value={
              process.env.NEXT_PUBLIC_SUPABASE_URL ? "•••• configured" : "unset"
            }
          />
        </div>
      </div>
    </div>
  );
}

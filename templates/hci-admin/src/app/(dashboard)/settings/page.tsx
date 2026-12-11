import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function SettingsPage() {
  const supabase = isSupabaseConfigured();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Label variant="signal">Settings</Label>
        <h1 className="text-xl font-semibold uppercase tracking-button">
          Environment
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-label">
            Auth backend
          </CardTitle>
          <CardDescription>
            Configure Supabase via `.env.local`. Without keys, sample mode uses a
            cookie session for local UI work.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Label>Mode</Label>
            <Input
              readOnly
              value={supabase ? "supabase" : "sample"}
              className="max-w-xs"
            />
          </div>
          <div className="flex flex-col gap-1">
            <Label>NEXT_PUBLIC_SUPABASE_URL</Label>
            <Input
              readOnly
              value={
                process.env.NEXT_PUBLIC_SUPABASE_URL
                  ? "•••• configured"
                  : "unset"
              }
              className="max-w-md"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const rows = [
  { id: "SES-1042", channel: "CH-A", status: "live" as const, frames: "018" },
  { id: "SES-1041", channel: "CH-B", status: "idle" as const, frames: "004" },
  { id: "SES-1039", channel: "CH-C", status: "fault" as const, frames: "000" },
];

export default function SessionsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Label variant="signal">Sessions</Label>
        <h1 className="text-xl font-semibold uppercase tracking-button">
          Active strips
        </h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xs uppercase tracking-label">
            Sample data
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-120 border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                {["ID", "Channel", "Status", "Frames"].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-2 font-mono text-xs font-medium uppercase tracking-label text-muted-foreground"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-border last:border-0">
                  <td className="px-4 py-2 font-mono text-xs uppercase tracking-button">
                    {row.id}
                  </td>
                  <td className="px-4 py-2 font-mono text-xs uppercase tracking-button">
                    {row.channel}
                  </td>
                  <td className="px-4 py-2">
                    <Badge
                      variant={
                        row.status === "live"
                          ? "success"
                          : row.status === "fault"
                            ? "destructive"
                            : "outline"
                      }
                    >
                      {row.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-primary">
                    {row.frames}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}

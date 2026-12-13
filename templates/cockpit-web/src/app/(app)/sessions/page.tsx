import { Badge } from "@/components/ui/badge";

const rows = [
  { id: "SES-1042", channel: "CH-A", status: "live" as const, frames: "018" },
  { id: "SES-1041", channel: "CH-B", status: "idle" as const, frames: "004" },
  { id: "SES-1039", channel: "CH-C", status: "fault" as const, frames: "000" },
];

export default function SessionsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
          Sessions
        </p>
        <h1 className="text-2xl font-normal tracking-tight text-foreground">
          Active strips
        </h1>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-120 border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              {["ID", "Channel", "Status", "Frames"].map((h) => (
                <th
                  key={h}
                  className="py-2 pr-6 font-mono text-xs font-medium uppercase tracking-label text-muted-foreground"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-6 font-mono text-xs uppercase tracking-button">
                  {row.id}
                </td>
                <td className="py-3 pr-6 font-mono text-xs uppercase tracking-button">
                  {row.channel}
                </td>
                <td className="py-3 pr-6">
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
                <td className="py-3 font-mono text-xs text-foreground">
                  {row.frames}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

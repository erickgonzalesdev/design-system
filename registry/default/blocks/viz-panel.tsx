import { BarChart } from "@/registry/default/ui/bar-chart";
import { HeatStrip } from "@/registry/default/ui/heat-strip";
import { LineChart } from "@/registry/default/ui/line-chart";
import { Meter } from "@/registry/default/ui/meter";
import { Sparkline } from "@/registry/default/ui/sparkline";
import { Timeline } from "@/registry/default/ui/timeline";

const sparkA = [12, 14, 13, 18, 22, 19, 24, 28, 26, 31, 29, 34];
const sparkB = [40, 38, 41, 36, 33, 30, 28, 25, 27, 24, 22, 20];

const loadSeries = [
  {
    id: "cpu",
    label: "CPU",
    data: [42, 48, 51, 47, 55, 62, 58, 64, 70, 66, 72, 68],
    series: 0 as const,
  },
  {
    id: "io",
    label: "I/O",
    data: [18, 22, 20, 28, 24, 30, 34, 32, 38, 36, 40, 37],
    series: 1 as const,
  },
];

/**
 * Composed visualization panel — sparks, meters, charts, timeline, heat strip.
 * Categorical charts use the full series set; intensity uses green→amber→red.
 */
export function VizPanel() {
  return (
    <div data-slot="viz-panel" className="flex flex-col gap-10">
      <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Capture rate", value: "99.1%", data: sparkA, series: 0 },
          { label: "Fault budget", value: "2", data: sparkB, series: 3 },
          {
            label: "Latency p95",
            value: "42ms",
            data: sparkA.slice().reverse(),
            series: 1,
          },
          {
            label: "Active strips",
            value: "128",
            data: sparkB.slice().reverse(),
            series: 2,
          },
        ].map((m) => (
          <div key={m.label} className="flex flex-col gap-2">
            <p className="font-mono text-xs uppercase tracking-label text-muted-foreground">
              {m.label}
            </p>
            <p className="text-2xl font-normal tracking-tight text-foreground">
              {m.value}
            </p>
            <Sparkline data={m.data} series={m.series} />
          </div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <LineChart
          title="Workstation load"
          description="CPU · I/O · last 12 samples"
          series={loadSeries}
          labels={["-11", "", "", "", "", "", "", "", "", "", "", "now"]}
        />
        <BarChart
          title="Channel throughput"
          description="MB/s · peak normalized"
          data={[
            { label: "CH-A", value: 84, series: 0 },
            { label: "CH-B", value: 62, series: 1 },
            { label: "CH-C", value: 41, series: 2 },
            { label: "CH-D", value: 28, series: 3 },
            { label: "CH-E", value: 19, series: 4 },
          ]}
          formatValue={(v) => `${v} MB/s`}
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h3 className="font-mono text-xs uppercase tracking-label text-muted-foreground">
            Levels
          </h3>
          {/* Semantic: ok / caution / hot */}
          <Meter label="Sync lock" value={94} series={0} />
          <Meter label="Buffer" value={72} series={2} />
          <Meter label="Thermal" value={38} series={3} />
        </div>
        <Timeline
          title="Event stream"
          description="Capture · sync · fault"
          events={[
            {
              id: "1",
              label: "Arm capture",
              time: "14:02:11",
              detail: "Strip A · mode HOLD",
              series: 2,
            },
            {
              id: "2",
              label: "Sync registry",
              time: "14:02:44",
              detail: "12 tokens · ok",
              series: 1,
            },
            {
              id: "3",
              label: "Fault · CH-C dropout",
              time: "14:03:02",
              detail: "Auto-clear pending",
              series: 3,
            },
          ]}
        />
      </div>

      <HeatStrip
        title="Activity matrix"
        description="Intensity by frame window · green → amber → red"
        values={[
          0.12, 0.18, 0.22, 0.38, 0.42, 0.48, 0.55, 0.62, 0.68, 0.74, 0.82,
          0.88, 0.2, 0.35, 0.7, 0.95,
        ]}
        labels={[
          "01",
          "",
          "",
          "04",
          "",
          "",
          "07",
          "",
          "",
          "10",
          "",
          "",
          "13",
          "",
          "",
          "16",
        ]}
      />
    </div>
  );
}

import { LineChart } from "@/registry/default/ui/line-chart";

export default function Particle() {
  return (
    <LineChart
      title="Signal trace"
      description="Sample particle"
      series={[
        {
          id: "a",
          label: "Primary",
          data: [10, 14, 12, 18, 22, 20, 26, 30],
          series: 2,
        },
        {
          id: "b",
          label: "Secondary",
          data: [6, 8, 9, 11, 10, 14, 13, 16],
          series: 1,
        },
      ]}
      labels={["T0", "", "", "", "", "", "", "T7"]}
    />
  );
}

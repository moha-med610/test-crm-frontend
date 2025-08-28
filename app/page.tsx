import { StatsCard } from "@/components/StatsCard";
import { AreaChart } from "@/components/AreaChart";

const chartData = [
  { name: "Jan", sales: 12000, leads: 40 },
  { name: "Feb", sales: 18000, leads: 52 },
  { name: "Mar", sales: 15000, leads: 47 },
  { name: "Apr", sales: 22000, leads: 61 },
  { name: "May", sales: 21000, leads: 58 },
  { name: "Jun", sales: 26000, leads: 70 },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Leads" value="238" subtext="+12% from last month" />
        <StatsCard title="Deals" value="54" subtext="+4% from last month" />
        <StatsCard title="Tasks" value="23 open" subtext="5 due today" />
        <StatsCard title="Revenue" value="$126,400" subtext="+8.2% MoM" />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-lg border bg-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Sales & Leads</h3>
          </div>
          <AreaChart data={chartData} />
        </div>
        <div className="rounded-lg border bg-card p-4">
          <h3 className="font-semibold mb-2">Recent Activity</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <span className="h-2 w-2 rounded-full bg-green-500 mt-2" />
              <div>
                <p className="font-medium">Deal won</p>
                <p className="text-muted-foreground">Initech Pilot closed for $12,000</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
              <div>
                <p className="font-medium">New lead</p>
                <p className="text-muted-foreground">Umbrella: Website redesign</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="h-2 w-2 rounded-full bg-yellow-500 mt-2" />
              <div>
                <p className="font-medium">Task due</p>
                <p className="text-muted-foreground">Follow up with Alice</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

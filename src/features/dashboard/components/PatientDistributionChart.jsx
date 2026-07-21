// src/features/dashboard/components/PatientDistributionChart.jsx

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";
import { patientDistribution } from "../data/mockDashboardData";

const total = patientDistribution.reduce((sum, entry) => sum + entry.value, 0);

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium">{name}</p>
      <p className="text-pine-300">{value} patients</p>
    </div>
  );
}

export default function PatientDistributionChart() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader title="Patient Distribution" subtitle="By department" />

      <div className="relative h-40">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={patientDistribution}
              dataKey="value"
              nameKey="name"
              innerRadius={48}
              outerRadius={68}
              paddingAngle={3}
              stroke="none"
            >
              {patientDistribution.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-xl font-display font-semibold text-ink-900">{total}</p>
          <p className="text-[11px] text-ink-400">patients</p>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {patientDistribution.map((entry) => (
          <li key={entry.name} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-ink-600">
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: entry.color }}
                aria-hidden="true"
              />
              {entry.name}
            </span>
            <span className="font-medium text-ink-900 tabular-nums">{entry.value}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

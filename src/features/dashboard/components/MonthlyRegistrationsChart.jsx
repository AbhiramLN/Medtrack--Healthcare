import { useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";
import { getMonthlyRegistrations } from "../utils/dashboardStats";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium mb-0.5">{label}</p>
      <p className="text-pine-300">{payload[0].value} new patients</p>
    </div>
  );
}

export default function MonthlyRegistrationsChart() {
  const data = useMemo(() => getMonthlyRegistrations(), []);

  return (
    <Card className="h-full">
      <CardHeader title="Monthly Patient Registrations" subtitle="New patients onboarded per month" />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={32} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(15, 107, 92, 0.06)" }} />
            <Bar dataKey="patients" fill="#0F6B5C" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

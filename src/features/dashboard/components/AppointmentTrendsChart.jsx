// src/features/dashboard/components/AppointmentTrendsChart.jsx

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";
import { appointmentTrends } from "../data/mockDashboardData";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium mb-0.5">{label}</p>
      <p className="text-pine-300">{payload[0].value} appointments</p>
    </div>
  );
}

export default function AppointmentTrendsChart() {
  return (
    <Card className="h-full">
      <CardHeader title="Appointment Trends" subtitle="Last 7 days" />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={appointmentTrends} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#5B6764", fontSize: 12 }}
            />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={32} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: "#96CCBC", strokeWidth: 1 }} />
            <Line
              type="monotone"
              dataKey="appointments"
              stroke="#0F6B5C"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "#0F6B5C", strokeWidth: 0 }}
              activeDot={{ r: 6, fill: "#0F6B5C", stroke: "#E4F2EE", strokeWidth: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

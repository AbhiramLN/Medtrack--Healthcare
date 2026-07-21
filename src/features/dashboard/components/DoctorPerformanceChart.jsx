import { useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";
import { getDoctorPerformanceData } from "../utils/dashboardStats";

const BAR_COLORS = ["#0F6B5C", "#2E8E74", "#5FAF98", "#96CCBC", "#C7E5DD", "#D08A2C"];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const { consultations, rating } = payload[0].payload;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium mb-0.5">{label}</p>
      <p className="text-pine-300">{consultations} consultations</p>
      <p className="text-ink-200">{rating}★ rating</p>
    </div>
  );
}

export default function DoctorPerformanceChart() {
  const data = useMemo(() => getDoctorPerformanceData(6), []);

  return (
    <Card className="h-full">
      <CardHeader title="Doctor Performance" subtitle="Total consultations, top performers" />
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={40} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={32} />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(15, 107, 92, 0.06)" }} />
            <Bar dataKey="consultations" radius={[6, 6, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={BAR_COLORS[index % BAR_COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

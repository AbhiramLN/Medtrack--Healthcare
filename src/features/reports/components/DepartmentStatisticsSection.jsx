import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

export default function DepartmentStatisticsSection({ departments }) {
  return (
    <Card>
      <CardHeader title="Department Statistics" subtitle="Doctors and patients per department" />
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={departments} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
            <XAxis dataKey="department" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 11 }} interval={0} angle={-20} textAnchor="end" height={60} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={32} allowDecimals={false} />
            <Tooltip content={<Tip />} cursor={{ fill: "rgba(15, 107, 92, 0.06)" }} />
            <Legend formatter={(value) => <span className="text-xs text-ink-600">{value}</span>} />
            <Bar dataKey="doctors" name="Doctors" fill="#0F6B5C" radius={[6, 6, 0, 0]} />
            <Bar dataKey="patients" name="Patients" fill="#D08A2C" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

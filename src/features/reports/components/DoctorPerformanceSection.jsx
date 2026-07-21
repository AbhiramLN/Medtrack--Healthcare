import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from "recharts";
import { Star } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import StatusBadge from "../../../components/ui/StatusBadge";
import EmptyState from "../../../components/ui/EmptyState";

const BAR_COLORS = ["#0F6B5C", "#2E8E74", "#5FAF98", "#96CCBC", "#C7E5DD", "#D08A2C", "#B45309"];
const AVAILABILITY_TONE = { available: "pine", busy: "amber", "on-leave": "neutral" };

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium mb-0.5">{label}</p>
      <p className="text-pine-300">{payload[0].value} consultations</p>
    </div>
  );
}

export default function DoctorPerformanceSection({ doctors }) {
  const chartData = doctors.slice(0, 8).map((d) => ({ name: d.name.replace("Dr. ", ""), consultations: d.consultations }));

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader title="Consultations by Doctor" subtitle="Top performers by total consultations" />
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 11 }} interval={0} angle={-15} textAnchor="end" height={42} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={32} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgba(15, 107, 92, 0.06)" }} />
              <Bar dataKey="consultations" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={entry.name} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card padded={false} className="overflow-hidden">
        <div className="p-5 pb-0">
          <CardHeader title="Doctor Performance Table" subtitle="Ranked by total consultations" />
        </div>
        {doctors.length === 0 ? (
          <div className="p-5">
            <EmptyState title="No doctors match this filter" description="Try a different department." />
          </div>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-ink-100 text-left">
                  <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Doctor</th>
                  <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Department</th>
                  <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Consultations</th>
                  <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Rating</th>
                  <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Satisfaction</th>
                  <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((d) => (
                  <tr key={d.id} className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors">
                    <td className="px-5 py-3 font-medium text-ink-900 whitespace-nowrap">{d.name}</td>
                    <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{d.department}</td>
                    <td className="px-5 py-3 text-ink-600 whitespace-nowrap tabular-nums">{d.consultations}</td>
                    <td className="px-5 py-3 text-ink-600 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                        {d.rating}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{d.satisfaction}%</td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <StatusBadge label={d.availability.replace("-", " ")} tone={AVAILABILITY_TONE[d.availability] || "neutral"} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

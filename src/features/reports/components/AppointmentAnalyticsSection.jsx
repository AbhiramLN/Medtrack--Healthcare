import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";
import { STATUS_CONFIG } from "../../appointments/utils/appointmentHelpers";

const STATUS_COLORS = { pending: "#B45309", confirmed: "#0F6B5C", completed: "#96CCBC", cancelled: "#D64545" };
const TYPE_COLORS = ["#0F6B5C", "#2E8E74", "#5FAF98", "#96CCBC", "#D08A2C"];

function Tip({ active, payload, label, suffix = "" }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      {label ? <p className="font-medium mb-0.5">{label}</p> : null}
      {payload[0].name}: {payload[0].value}
      {suffix}
    </div>
  );
}

export default function AppointmentAnalyticsSection({ analytics }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card>
        <CardHeader title="Appointment Status Breakdown" subtitle={`${analytics.total} appointments total`} />
        <div className="h-64 flex items-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={analytics.statusBreakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {analytics.statusBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || "#96CCBC"} />
                ))}
              </Pie>
              <Tooltip content={<Tip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-2 justify-center -mt-2">
          {analytics.statusBreakdown.map(({ name, value }) => {
            const config = STATUS_CONFIG[name];
            return (
              <span key={name} className="inline-flex items-center gap-1.5 text-xs text-ink-600">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[name] }} aria-hidden="true" />
                {config?.label || name} ({value})
              </span>
            );
          })}
        </div>
      </Card>

      <Card>
        <CardHeader title="Appointment Types" subtitle="Distribution by visit type" />
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analytics.typeBreakdown} layout="vertical" margin={{ top: 8, right: 24, left: 8, bottom: 0 }}>
              <CartesianGrid horizontal={false} stroke="#DDE4E2" strokeDasharray="4 4" />
              <XAxis type="number" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} allowDecimals={false} />
              <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={90} />
              <Tooltip content={<Tip />} cursor={{ fill: "rgba(15, 107, 92, 0.06)" }} />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {analytics.typeBreakdown.map((entry, index) => (
                  <Cell key={entry.name} fill={TYPE_COLORS[index % TYPE_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader title="Appointment Volume (Last 7 Days)" subtitle="Daily appointment count" />
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.dailyVolume} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="apptVolumeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F6B5C" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#0F6B5C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={28} allowDecimals={false} />
              <Tooltip content={<Tip suffix=" appointments" />} />
              <Area type="monotone" dataKey="appointments" stroke="#0F6B5C" strokeWidth={2} fill="url(#apptVolumeFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

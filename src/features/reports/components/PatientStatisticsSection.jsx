import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import Card, { CardHeader } from "../../../components/ui/Card";
import StatusBadge from "../../../components/ui/StatusBadge";
import { STATUS_CONFIG } from "../../patients/utils/patientHelpers";

const GENDER_COLORS = { Male: "#0F6B5C", Female: "#D08A2C", Other: "#5FAF98" };
const AGE_COLOR = "#0F6B5C";

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      {name}: {value} patients
    </div>
  );
}

export default function PatientStatisticsSection({ stats }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card>
        <CardHeader title="Gender Distribution" subtitle={`${stats.total} patients total`} />
        <div className="h-64 flex items-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats.genderDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {stats.genderDistribution.map((entry) => (
                  <Cell key={entry.name} fill={GENDER_COLORS[entry.name] || "#96CCBC"} />
                ))}
              </Pie>
              <Tooltip content={<DonutTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={28}
                formatter={(value) => <span className="text-xs text-ink-600">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <CardHeader title="Age Distribution" subtitle="Patients grouped by age band" />
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stats.ageDistribution} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
              <XAxis dataKey="band" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={28} allowDecimals={false} />
              <Tooltip
                cursor={{ fill: "rgba(15, 107, 92, 0.06)" }}
                content={({ active, payload, label }) =>
                  active && payload?.length ? (
                    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
                      {label}: {payload[0].value} patients
                    </div>
                  ) : null
                }
              />
              <Bar dataKey="patients" fill={AGE_COLOR} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader title="Patient Status Breakdown" subtitle="Current status across all patients" />
        <div className="flex flex-wrap gap-3">
          {stats.statusDistribution.map(({ name, value }) => {
            const config = STATUS_CONFIG[name] || { label: name, tone: "neutral" };
            return (
              <div key={name} className="flex items-center gap-2 rounded-lg bg-canvas px-3 py-2">
                <StatusBadge label={config.label} tone={config.tone} live={config.live} />
                <span className="text-sm font-medium text-ink-900 tabular-nums">{value}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

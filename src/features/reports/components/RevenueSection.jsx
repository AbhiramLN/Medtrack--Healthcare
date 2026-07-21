import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import { IndianRupee } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";

function formatINR(value) {
  return `₹${(value / 1000).toFixed(1)}K`;
}

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-900 text-white text-xs rounded-lg px-3 py-2 shadow-popover">
      <p className="font-medium mb-0.5">{label}</p>
      <p className="text-pine-300">₹{payload[0].value.toLocaleString("en-IN")}</p>
    </div>
  );
}

export default function RevenueSection({ revenue }) {
  return (
    <div className="space-y-5">
      <Card className="bg-gradient-to-br from-pine-500 to-pine-700 border-none">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <IndianRupee className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs text-pine-100">Estimated Revenue (8-month trend)</p>
            <p className="text-2xl font-display font-semibold text-white tabular-nums">
              ₹{revenue.total.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-pine-100/80">
          Estimated from patient volume — MedTrack doesn't have a billing module yet, so this is a UI-only
          projection rather than ledger data.
        </p>
      </Card>

      <Card>
        <CardHeader title="Monthly Revenue Trend" subtitle="Estimated, month over month" />
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenue.monthly} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={48} tickFormatter={formatINR} />
              <Tooltip content={<Tip />} />
              <Line type="monotone" dataKey="revenue" stroke="#0F6B5C" strokeWidth={2.5} dot={{ r: 3, fill: "#0F6B5C" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <CardHeader title="Revenue by Department" subtitle="Estimated contribution per department" />
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenue.byDepartment} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="#DDE4E2" strokeDasharray="4 4" />
              <XAxis dataKey="department" tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 11 }} interval={0} angle={-20} textAnchor="end" height={54} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "#5B6764", fontSize: 12 }} width={48} tickFormatter={formatINR} />
              <Tooltip content={<Tip />} cursor={{ fill: "rgba(15, 107, 92, 0.06)" }} />
              <Bar dataKey="revenue" fill="#D08A2C" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

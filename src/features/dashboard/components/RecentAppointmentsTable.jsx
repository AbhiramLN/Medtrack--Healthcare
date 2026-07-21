// src/features/dashboard/components/RecentAppointmentsTable.jsx
//
// Sprint 5: now sources from the real Appointments store (see
// ../utils/dashboardStats.js -> getRecentAppointments) instead of the
// Sprint 2 static mock, and "View all" links to the full module.

import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import StatusBadge from "../../../components/ui/StatusBadge";
import Button from "../../../components/ui/Button";
import { getRecentAppointments } from "../utils/dashboardStats";
import { STATUS_CONFIG, formatDate, formatTime12h } from "../../appointments/utils/appointmentHelpers";

export default function RecentAppointmentsTable() {
  const navigate = useNavigate();
  const appointments = useMemo(() => getRecentAppointments(6), []);

  return (
    <Card padded={false} className="h-full flex flex-col overflow-hidden">
      <div className="p-5 pb-0">
        <CardHeader
          title="Recent Appointments"
          subtitle="Latest activity across all departments"
          action={
            <Button
              variant="ghost"
              size="sm"
              icon={ArrowUpRight}
              iconPosition="right"
              onClick={() => navigate("/appointments")}
            >
              View all
            </Button>
          }
        />
      </div>

      <div className="overflow-x-auto flex-1 scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-y border-ink-100 text-left">
              <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Patient</th>
              <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Doctor</th>
              <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Date &amp; Time</th>
              <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Department</th>
              <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => {
              const status = STATUS_CONFIG[appt.status];
              return (
                <tr
                  key={appt.id}
                  className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors cursor-pointer"
                  onClick={() => navigate("/appointments")}
                >
                  <td className="px-5 py-3 font-medium text-ink-900 whitespace-nowrap">{appt.patientName}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{appt.doctorName}</td>
                  <td className="px-5 py-3 text-ink-600 font-mono text-xs whitespace-nowrap">
                    {formatDate(appt.date)} · {formatTime12h(appt.time)}
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{appt.department}</td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge label={status.label} tone={status.tone} live={status.live} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

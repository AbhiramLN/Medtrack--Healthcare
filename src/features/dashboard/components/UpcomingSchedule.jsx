// src/features/dashboard/components/UpcomingSchedule.jsx
//
// Sprint 5: now sources today's real appointments (see
// ../utils/dashboardStats.js -> getTodaysSchedule) instead of the
// Sprint 2 static mock.

import { useMemo } from "react";
import { Stethoscope } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import { getTodaysSchedule } from "../utils/dashboardStats";
import { formatTime12h } from "../../appointments/utils/appointmentHelpers";

export default function UpcomingSchedule() {
  const schedule = useMemo(() => getTodaysSchedule(), []);

  return (
    <Card>
      <CardHeader title="Today's Schedule" subtitle={`${schedule.length} appointments today`} />

      {schedule.length === 0 ? (
        <p className="text-sm text-ink-400">No appointments scheduled for today.</p>
      ) : (
        <ol className="relative space-y-5 before:absolute before:left-[27px] before:top-1 before:bottom-1 before:w-px before:bg-ink-100">
          {schedule.map((item) => (
            <li key={item.id} className="relative flex gap-3 pl-0">
              <div className="flex flex-col items-center w-14 shrink-0">
                <span className="text-xs font-mono text-ink-600 leading-tight text-center">
                  {formatTime12h(item.time).replace(" ", "\u00A0")}
                </span>
                <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-pine-500 ring-4 ring-pine-50 z-10" />
              </div>

              <div className="flex-1 pb-1">
                <p className="text-sm font-medium text-ink-900">{item.patientName}</p>
                <p className="text-xs text-ink-400 mt-0.5 flex items-center gap-1">
                  <Stethoscope className="h-3 w-3" aria-hidden="true" />
                  {item.doctorName} · {item.department}
                </p>
                <span className="inline-block mt-1.5 text-[11px] font-medium text-pine-600 bg-pine-50 rounded-full px-2 py-0.5">
                  {item.type}
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

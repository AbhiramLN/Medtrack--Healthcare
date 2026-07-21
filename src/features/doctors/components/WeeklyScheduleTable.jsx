// src/features/doctors/components/WeeklyScheduleTable.jsx

import { CalendarDays } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import StatusBadge from "../../../components/ui/StatusBadge";
import { formatTime12h } from "../utils/doctorHelpers";

export default function WeeklyScheduleTable({ schedule }) {
  return (
    <Card>
      <CardHeader title="Weekly Schedule" subtitle="Consultation availability by day" />
      <div className="space-y-1">
        {schedule.map((entry) => (
          <div
            key={entry.day}
            className="flex items-center justify-between gap-3 py-2.5 border-b border-ink-100 last:border-0"
          >
            <div className="flex items-center gap-2.5">
              <CalendarDays className="h-4 w-4 text-ink-400" aria-hidden="true" />
              <span className="text-sm font-medium text-ink-900 w-24">{entry.day}</span>
            </div>
            {entry.available ? (
              <span className="text-sm text-ink-600">
                {formatTime12h(entry.start)} – {formatTime12h(entry.end)}
              </span>
            ) : (
              <StatusBadge label="Off" tone="neutral" />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

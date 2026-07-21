// src/features/doctors/components/form/ScheduleFields.jsx
//
// Fixed 7-row editor (one per weekday) rather than an add/remove list
// — a doctor's week always has exactly seven days, so the only useful
// controls are per-day hours and an available/off toggle.

import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";
import Button from "../../../../components/ui/Button";

export default function ScheduleFields({ form, onChange }) {
  function updateDay(index, key, value) {
    const next = form.weeklySchedule.map((entry, i) => (i === index ? { ...entry, [key]: value } : entry));
    onChange("weeklySchedule", next);
  }

  function toggleAvailable(index) {
    const entry = form.weeklySchedule[index];
    const nextAvailable = !entry.available;
    updateDay(index, "available", nextAvailable);
  }

  return (
    <Card>
      <CardHeader title="Weekly Schedule" subtitle="Set consultation hours for each day" />
      <div className="space-y-3">
        {form.weeklySchedule.map((entry, index) => (
          <div
            key={entry.day}
            className="grid grid-cols-1 sm:grid-cols-[100px_1fr_1fr_auto] gap-2 items-end bg-canvas/60 rounded-lg p-3"
          >
            <p className="text-sm font-medium text-ink-900 sm:pb-2.5">{entry.day}</p>
            <Input
              type="time"
              label="Start"
              disabled={!entry.available}
              value={entry.start}
              onChange={(event) => updateDay(index, "start", event.target.value)}
            />
            <Input
              type="time"
              label="End"
              disabled={!entry.available}
              value={entry.end}
              onChange={(event) => updateDay(index, "end", event.target.value)}
            />
            <Button
              type="button"
              variant={entry.available ? "secondary" : "primary"}
              size="sm"
              onClick={() => toggleAvailable(index)}
              className="sm:mb-0"
            >
              {entry.available ? "Mark Off" : "Mark Available"}
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

import { useState } from "react";
import { Bell } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import ToggleSwitch from "../../../components/ui/ToggleSwitch";
import { notify } from "../../../lib/toast";
import { getNotificationPrefs, saveNotificationPrefs } from "../data/settingsStore";

const GROUPS = [
  {
    title: "Email",
    items: [
      { key: "emailAppointments", label: "Appointment updates", description: "New bookings, reschedules, and cancellations." },
      { key: "emailPrescriptions", label: "Prescription activity", description: "When a prescription is created or edited." },
    ],
  },
  {
    title: "SMS",
    items: [
      { key: "smsReminders", label: "Appointment reminders", description: "Sent to patients ahead of their visit." },
      { key: "smsAlerts", label: "Critical alerts", description: "Urgent, time-sensitive patient status changes." },
    ],
  },
  {
    title: "In-App",
    items: [
      { key: "pushNotifications", label: "Push notifications", description: "Real-time alerts inside MedTrack." },
      { key: "weeklyDigest", label: "Weekly summary digest", description: "A Monday-morning recap of the past week." },
    ],
  },
];

export default function NotificationSettingsSection() {
  const [prefs, setPrefs] = useState(() => getNotificationPrefs());

  function handleToggle(key, value) {
    const updated = saveNotificationPrefs({ [key]: value });
    setPrefs(updated);
    notify.success("Notification preferences updated.");
  }

  return (
    <Card>
      <CardHeader
        title="Notification Preferences"
        subtitle="Control what MedTrack notifies you about"
        action={<Bell className="h-5 w-5 text-ink-300" aria-hidden="true" />}
      />
      <div className="divide-y divide-ink-100">
        {GROUPS.map((group) => (
          <div key={group.title} className="py-3 first:pt-0 last:pb-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400 mb-1">{group.title}</p>
            {group.items.map((item) => (
              <ToggleSwitch
                key={item.key}
                id={item.key}
                label={item.label}
                description={item.description}
                checked={prefs[item.key]}
                onChange={(value) => handleToggle(item.key, value)}
              />
            ))}
          </div>
        ))}
      </div>
    </Card>
  );
}

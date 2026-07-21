// src/features/dashboard/components/WelcomeSection.jsx
//
// Top-of-dashboard greeting + quick actions. Lives in the dashboard
// feature folder (not ui/) because the copy and actions here are
// specific to this page, not reused elsewhere.
//
// Sprint 5: quick actions now navigate to their respective modules
// instead of being inert buttons.

import { useNavigate } from "react-router-dom";
import { CalendarPlus, UserPlus, Stethoscope, ClipboardPlus } from "lucide-react";
import Button from "../../../components/ui/Button";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function WelcomeSection({ userName = "there" }) {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const firstName = userName.split(" ")[0];

  const quickActions = [
    { label: "New Appointment", icon: CalendarPlus, to: "/appointments" },
    { label: "Add Patient", icon: UserPlus, to: "/patients/new" },
    { label: "Add Doctor", icon: Stethoscope, to: "/doctors/new" },
    { label: "New Prescription", icon: ClipboardPlus, to: "/prescriptions/new" },
  ];

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">
          {getGreeting()}, {firstName}
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          {today} — here's what's happening across the clinic today.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1 lg:mx-0 lg:px-0 scrollbar-thin">
        {quickActions.map(({ label, icon, to }) => (
          <Button
            key={label}
            variant="secondary"
            size="sm"
            icon={icon}
            className="whitespace-nowrap shrink-0"
            onClick={() => navigate(to)}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}

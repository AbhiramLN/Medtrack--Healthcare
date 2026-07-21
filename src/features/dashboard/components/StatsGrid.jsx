// src/features/dashboard/components/StatsGrid.jsx
//
// Sprint 5: switched from the static kpiStats mock to live figures
// computed from the Patients/Doctors/Appointments stores (see
// ../utils/dashboardStats.js) — Today's Patients, Today's
// Appointments, and Active Doctors now reflect real module data;
// Revenue stays an estimate since there's no billing module.

import { useMemo } from "react";
import { Users, CalendarClock, Stethoscope, IndianRupee } from "lucide-react";
import StatCard from "../../../components/ui/StatCard";
import { computeDashboardStats } from "../utils/dashboardStats";

const ICONS = {
  patientsToday: Users,
  appointmentsToday: CalendarClock,
  activeDoctors: Stethoscope,
  revenue: IndianRupee,
};

const TONES = {
  patientsToday: "pine",
  appointmentsToday: "pine",
  activeDoctors: "amber",
  revenue: "pine",
};

export default function StatsGrid() {
  const stats = useMemo(() => computeDashboardStats(), []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.id}
          icon={ICONS[stat.id]}
          tone={TONES[stat.id]}
          label={stat.label}
          value={stat.value}
          change={stat.change}
          direction={stat.direction}
          note={stat.note}
        />
      ))}
    </div>
  );
}

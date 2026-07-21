import { Users, Stethoscope, CalendarClock, ClipboardList } from "lucide-react";
import StatCard from "../../../components/ui/StatCard";

export default function OverviewSection({ overview }) {
  const cards = [
    {
      icon: Users,
      tone: "pine",
      label: "Total Patients",
      value: String(overview.totalPatients),
      change: 6.4,
      direction: "up",
      note: `${overview.activePatients} currently active`,
    },
    {
      icon: Stethoscope,
      tone: "amber",
      label: "Total Doctors",
      value: String(overview.totalDoctors),
      change: 2.1,
      direction: "up",
      note: `${overview.availableDoctors} available now`,
    },
    {
      icon: CalendarClock,
      tone: "pine",
      label: "Total Appointments",
      value: String(overview.totalAppointments),
      change: 9.8,
      direction: "up",
      note: `${overview.completedAppointments} completed`,
    },
    {
      icon: ClipboardList,
      tone: "pine",
      label: "Prescriptions Issued",
      value: String(overview.totalPrescriptions),
      change: 4.5,
      direction: "up",
      note: `Across ${overview.departments} departments`,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <StatCard key={card.label} {...card} />
      ))}
    </div>
  );
}

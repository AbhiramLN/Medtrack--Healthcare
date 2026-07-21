// src/features/doctors/components/PerformanceSummary.jsx
//
// UI-only mock metrics (no real analytics backend yet). Reuses the
// same StatCard used on the Dashboard so this reads as one consistent
// "KPI" visual language across the product rather than a bespoke widget.

import { Star, Users, Timer, Smile } from "lucide-react";
import StatCard from "../../../components/ui/StatCard";

export default function PerformanceSummary({ performance }) {
  const stats = [
    {
      icon: Star,
      label: "Average Rating",
      value: performance.rating ? performance.rating.toFixed(1) : "—",
      change: 2,
      direction: "up",
      note: "Based on post-consultation patient feedback.",
      tone: "amber",
    },
    {
      icon: Users,
      label: "Total Consultations",
      value: performance.totalConsultations?.toLocaleString?.() ?? performance.totalConsultations ?? "0",
      change: 5,
      direction: "up",
      note: "Lifetime consultations logged in MedTrack.",
      tone: "pine",
    },
    {
      icon: Timer,
      label: "Avg. Consultation Time",
      value: performance.avgConsultationTime || "—",
      change: 3,
      direction: "down",
      note: "Trending shorter over the last quarter.",
      tone: "pine",
    },
    {
      icon: Smile,
      label: "Patient Satisfaction",
      value: performance.patientSatisfaction || "—",
      change: 1,
      direction: "up",
      note: "Share of visits rated 4 stars or higher.",
      tone: "amber",
    },
  ];

  return (
    <div>
      <div className="mb-3">
        <h3 className="text-base font-semibold text-ink-900">Performance Summary</h3>
        <p className="text-sm text-ink-400 mt-0.5">Illustrative metrics — analytics integration coming soon.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  );
}

// src/components/ui/StatCard.jsx
//
// Reusable KPI card — belongs in ui/ (not the dashboard feature folder)
// because Patients, Doctors, and Reports will all need the same
// "metric + trend" presentation later.

import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "../../lib/cn";

const TONES = {
  pine: "bg-pine-50 text-pine-600",
  amber: "bg-amber-50 text-amber-600",
  coral: "bg-coral-50 text-coral-600",
};

export default function StatCard({ icon: Icon, label, value, change, direction = "up", note, tone = "pine" }) {
  const isPositiveTrend = direction === "up";
  const TrendIcon = isPositiveTrend ? TrendingUp : TrendingDown;

  return (
    <div className="group bg-white rounded-xl border border-ink-100 shadow-card p-5 transition-all duration-200 hover:shadow-popover hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "h-10 w-10 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
            TONES[tone]
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 text-xs font-medium rounded-full px-2 py-1",
            isPositiveTrend ? "bg-pine-50 text-pine-600" : "bg-coral-50 text-coral-600"
          )}
        >
          <TrendIcon className="h-3 w-3" aria-hidden="true" />
          {Math.abs(change)}%
        </span>
      </div>

      <p className="mt-4 text-2xl font-display font-semibold text-ink-900 tabular-nums">
        {value}
      </p>
      <p className="mt-1 text-sm text-ink-400">{label}</p>
      <p className="mt-2.5 text-xs text-ink-400 border-t border-ink-100 pt-2.5">{note}</p>
    </div>
  );
}

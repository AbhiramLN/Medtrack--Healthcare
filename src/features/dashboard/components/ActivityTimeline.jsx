// src/features/dashboard/components/ActivityTimeline.jsx

import { motion } from "framer-motion";
import Card, { CardHeader } from "../../../components/ui/Card";
import { activityTimeline } from "../data/mockDashboardData";

const DOT_TONES = {
  pine: "bg-pine-500 ring-pine-50",
  amber: "bg-amber-500 ring-amber-50",
  coral: "bg-coral-500 ring-coral-50",
  ink: "bg-ink-400 ring-ink-50",
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export default function ActivityTimeline() {
  return (
    <Card>
      <CardHeader title="Recent Activity" subtitle="Live feed across the clinic" />

      <motion.ol
        variants={container}
        initial="hidden"
        animate="show"
        className="relative space-y-5 before:absolute before:left-[5px] before:top-1.5 before:bottom-1.5 before:w-px before:bg-ink-100"
      >
        {activityTimeline.map((entry) => (
          <motion.li key={entry.id} variants={item} className="relative flex gap-3 pl-5">
            <span
              className={`absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full ring-4 ${DOT_TONES[entry.tone]}`}
              aria-hidden="true"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-ink-900">{entry.label}</p>
                <span className="text-[11px] text-ink-400 shrink-0">{entry.time}</span>
              </div>
              <p className="text-xs text-ink-400 mt-0.5">{entry.detail}</p>
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </Card>
  );
}

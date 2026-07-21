import { motion } from "framer-motion";
import { CalendarClock } from "lucide-react";
import Card, { CardHeader } from "../../../../components/ui/Card";
import { formatDate } from "../../utils/patientHelpers";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export default function VisitTimelineCard({ visits }) {
  return (
    <Card>
      <CardHeader title="Visit History" subtitle="Previous consultations, most recent first" />

      {visits?.length ? (
        <motion.ol
          variants={container}
          initial="hidden"
          animate="show"
          className="relative space-y-5 before:absolute before:left-[5px] before:top-1.5 before:bottom-1.5 before:w-px before:bg-ink-100"
        >
          {visits.map((visit) => (
            <motion.li key={visit.id} variants={item} className="relative flex gap-3 pl-5">
              <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full ring-4 bg-pine-500 ring-pine-50" aria-hidden="true" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-ink-900">{visit.diagnosis}</p>
                  <span className="text-[11px] text-ink-400 shrink-0">{formatDate(visit.date)}</span>
                </div>
                <p className="text-xs text-ink-400 mt-0.5">
                  {visit.doctor} · {visit.department} · {visit.type}
                </p>
                {visit.notes && <p className="text-sm text-ink-600 mt-1.5">{visit.notes}</p>}
              </div>
            </motion.li>
          ))}
        </motion.ol>
      ) : (
        <p className="text-sm text-ink-400 flex items-center gap-2">
          <CalendarClock className="h-4 w-4" aria-hidden="true" /> No previous visits recorded.
        </p>
      )}
    </Card>
  );
}

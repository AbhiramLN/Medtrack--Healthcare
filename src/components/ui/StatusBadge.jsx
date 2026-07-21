import { cn } from "../../lib/cn";

/**
 * MedTrack's signature status indicator.
 *
 * Every clinical workflow revolves around status — a patient is
 * Waiting, In Session, or Discharged; an appointment is Confirmed,
 * Pending, or Cancelled. This badge is the one place color carries
 * meaning throughout the product, and "live" states get a quiet
 * animated pulse (like a vitals monitor) instead of a static dot.
 */
const TONES = {
  neutral: "bg-ink-50 text-ink-600",
  pine: "bg-pine-50 text-pine-700",
  amber: "bg-amber-50 text-amber-600",
  coral: "bg-coral-50 text-coral-600",
};

const DOT_TONES = {
  neutral: "bg-ink-400",
  pine: "bg-pine-500",
  amber: "bg-amber-500",
  coral: "bg-coral-500",
};

export default function StatusBadge({ label, tone = "neutral", live = false, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        TONES[tone],
        className
      )}
    >
      <span className="relative flex h-1.5 w-1.5">
        {live && (
          <span
            className={cn(
              "absolute inline-flex h-full w-full rounded-full animate-pulseRing",
              DOT_TONES[tone]
            )}
            aria-hidden="true"
          />
        )}
        <span className={cn("relative inline-flex rounded-full h-1.5 w-1.5", DOT_TONES[tone])} />
      </span>
      {label}
    </span>
  );
}

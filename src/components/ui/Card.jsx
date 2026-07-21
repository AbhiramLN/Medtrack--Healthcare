import { cn } from "../../lib/cn";

/**
 * Base surface for all content modules. Every module in MedTrack
 * (patient lists, appointment queues, chart panels) sits on this
 * same card so the product reads as one coherent system.
 */
export default function Card({ children, className, padded = true, ...props }) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl border border-ink-100 shadow-card",
        padded && "p-5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn("flex items-start justify-between gap-4 mb-4", className)}>
      <div>
        <h3 className="text-base font-semibold text-ink-900">{title}</h3>
        {subtitle && <p className="text-sm text-ink-400 mt-0.5">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

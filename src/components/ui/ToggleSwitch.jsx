import { cn } from "../../lib/cn";

/**
 * Accessible on/off switch (role="switch"). Used by Notification and
 * Security Settings — kept in ui/ since it's a generic form control,
 * not specific to Settings.
 */
export default function ToggleSwitch({ checked, onChange, label, description, disabled = false, id }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <div className="min-w-0">
        {label && (
          <label htmlFor={id} className="text-sm font-medium text-ink-900 cursor-pointer">
            {label}
          </label>
        )}
        {description && <p className="text-xs text-ink-400 mt-0.5">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine-500",
          checked ? "bg-pine-500" : "bg-ink-100",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <span
          className={cn(
            "inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-card transition-transform duration-200",
            checked ? "translate-x-[22px]" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}

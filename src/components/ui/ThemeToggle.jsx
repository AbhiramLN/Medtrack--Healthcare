import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "../../lib/cn";
import { useThemeContext } from "../../hooks/ThemeContext";

const OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

/**
 * Segmented Light/Dark/System control. `compact` renders icon-only
 * (used in Topbar); the full version with labels is used in
 * Settings > Theme Settings.
 */
export default function ThemeToggle({ compact = false, className }) {
  const { mode, setMode } = useThemeContext();

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={cn("inline-flex items-center gap-0.5 rounded-lg bg-ink-50 dark:bg-white/5 p-1", className)}
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setMode(value)}
            title={label}
            className={cn(
              "flex items-center gap-1.5 rounded-md text-xs font-medium transition-colors",
              compact ? "h-7 w-7 justify-center" : "px-3 py-1.5",
              active
                ? "bg-white dark:bg-ink-800 text-pine-600 dark:text-pine-300 shadow-card"
                : "text-ink-400 dark:text-ink-200 hover:text-ink-600 dark:hover:text-white"
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}

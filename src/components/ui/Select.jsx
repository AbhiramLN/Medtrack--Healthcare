import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * Styled select control, deliberately mirroring Input's label/error/hint
 * API so forms can mix the two without visual seams. Used for filters
 * and multi-section forms alike (Patients today, Doctors/Appointments
 * will reuse it next).
 */
const Select = forwardRef(
  (
    { label, error, hint, icon: Icon, className, id, required, children, placeholder, ...props },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id || generatedId;
    const errorId = `${selectId}-error`;
    const hintId = `${selectId}-hint`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-ink-900 mb-1.5">
            {label}
            {required && <span className="text-coral-500 ml-0.5">*</span>}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <Icon
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none"
              aria-hidden="true"
            />
          )}
          <select
            ref={ref}
            id={selectId}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            required={required}
            defaultValue={props.value !== undefined ? undefined : ""}
            className={cn(
              "w-full h-10 rounded-lg border bg-white text-sm text-ink-900 appearance-none",
              "transition-colors duration-150 cursor-pointer",
              "focus:outline-none focus:ring-2 focus:ring-pine-500/30 focus:border-pine-500",
              Icon ? "pl-9 pr-9" : "pl-3 pr-9",
              error ? "border-coral-400" : "border-ink-100",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled={required}>
                {placeholder}
              </option>
            )}
            {children}
          </select>
          <ChevronDown
            className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none"
            aria-hidden="true"
          />
        </div>
        {error ? (
          <p id={errorId} className="mt-1.5 text-xs text-coral-600">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="mt-1.5 text-xs text-ink-400">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

Select.displayName = "Select";
export default Select;

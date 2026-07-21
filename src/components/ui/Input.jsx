import { forwardRef, useId } from "react";
import { cn } from "../../lib/cn";

/**
 * Text input with a bound label and error message.
 * The label/error are always linked to the field via aria attributes
 * so the component is accessible by default, not as an afterthought.
 */
const Input = forwardRef(
  ({ label, error, hint, icon: Icon, className, id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-ink-900 mb-1.5"
          >
            {label}
            {required && <span className="text-coral-500 ml-0.5">*</span>}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <Icon
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400"
              aria-hidden="true"
            />
          )}
          <input
            ref={ref}
            id={inputId}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            required={required}
            className={cn(
              "w-full h-10 rounded-lg border bg-white text-sm text-ink-900",
              "placeholder:text-ink-400",
              "transition-colors duration-150",
              "focus:outline-none focus:ring-2 focus:ring-pine-500/30 focus:border-pine-500",
              Icon ? "pl-9 pr-3" : "px-3",
              error ? "border-coral-400" : "border-ink-100",
              className
            )}
            {...props}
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

Input.displayName = "Input";
export default Input;

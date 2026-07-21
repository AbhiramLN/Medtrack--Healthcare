import { forwardRef, useId } from "react";
import { cn } from "../../lib/cn";

/**
 * Multi-line text field. Mirrors Input's label/error/hint API exactly
 * so forms can mix single-line and multi-line fields without a visual
 * seam (used for doctor's notes, prescription remarks, EMR entries).
 */
const Textarea = forwardRef(
  ({ label, error, hint, className, id, required, rows = 3, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id || generatedId;
    const errorId = `${textareaId}-error`;
    const hintId = `${textareaId}-hint`;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-ink-900 mb-1.5">
            {label}
            {required && <span className="text-coral-500 ml-0.5">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          required={required}
          className={cn(
            "w-full rounded-lg border bg-white text-sm text-ink-900 px-3 py-2",
            "placeholder:text-ink-400 resize-y",
            "transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-pine-500/30 focus:border-pine-500",
            error ? "border-coral-400" : "border-ink-100",
            className
          )}
          {...props}
        />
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

Textarea.displayName = "Textarea";
export default Textarea;

import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../lib/cn";

const VARIANTS = {
  primary:
    "bg-pine-500 text-white hover:bg-pine-600 active:bg-pine-700 shadow-card",
  secondary:
    "bg-white text-ink-900 border border-ink-100 hover:bg-ink-50 active:bg-ink-100",
  ghost:
    "bg-transparent text-ink-600 hover:bg-ink-50 active:bg-ink-100",
  danger:
    "bg-coral-500 text-white hover:bg-coral-600 active:bg-coral-700 shadow-card",
  link: "bg-transparent text-pine-600 hover:text-pine-700 underline-offset-4 hover:underline p-0 h-auto",
};

const SIZES = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-11 px-5 text-base gap-2",
  icon: "h-10 w-10 p-0",
};

/**
 * Primary interactive control for MedTrack.
 * Keeps a single consistent focus ring, disabled state, and loading state
 * across every button in the product so behavior never has to be relearned.
 */
const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      icon: Icon,
      iconPosition = "left",
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium",
          "transition-colors duration-150",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
          VARIANTS[variant],
          SIZES[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          Icon && iconPosition === "left" && <Icon className="h-4 w-4" aria-hidden="true" />
        )}
        {children}
        {!loading && Icon && iconPosition === "right" && (
          <Icon className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;

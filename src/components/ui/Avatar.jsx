import { cn } from "../../lib/cn";

const SIZES = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-12 w-12 text-base",
};

function initialsFromName(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/**
 * Initials-based avatar. Deliberately no dependency on external
 * profile-photo assets — clinical staff data is often photo-less,
 * and initials-on-brand-color reads as more "enterprise SaaS" than
 * a generic silhouette placeholder icon.
 */
export default function Avatar({ name, size = "md", className }) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-pine-500 text-white font-semibold shrink-0",
        SIZES[size],
        className
      )}
      title={name}
    >
      {initialsFromName(name) || "?"}
    </div>
  );
}

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class names safely, resolving Tailwind conflicts.
 * Usage: cn("px-2 py-1", condition && "bg-pine-500", className)
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

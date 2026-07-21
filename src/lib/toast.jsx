// src/lib/toast.js
//
// Final sprint: a thin, consistent wrapper around react-toastify.
// Existing modules already call `toast.success(...)` / `toast.error(...)`
// directly and are left as-is (out of scope this sprint) — this
// helper is additive, for the new Reports/Settings modules and any
// future work, and standardizes icon + options so toasts read as one
// coherent system rather than ad hoc calls.

import { toast } from "react-toastify";
import { CheckCircle2, XCircle, AlertTriangle, Info } from "lucide-react";

const DEFAULT_OPTIONS = { icon: false };

function withIcon(Icon, colorClass) {
  return <Icon className={`h-5 w-5 ${colorClass}`} aria-hidden="true" />;
}

export const notify = {
  success: (message, options = {}) =>
    toast.success(message, { ...DEFAULT_OPTIONS, icon: withIcon(CheckCircle2, "text-pine-500"), ...options }),
  error: (message, options = {}) =>
    toast.error(message, { ...DEFAULT_OPTIONS, icon: withIcon(XCircle, "text-coral-500"), ...options }),
  warning: (message, options = {}) =>
    toast.warning(message, { ...DEFAULT_OPTIONS, icon: withIcon(AlertTriangle, "text-amber-500"), ...options }),
  info: (message, options = {}) =>
    toast.info(message, { ...DEFAULT_OPTIONS, icon: withIcon(Info, "text-pine-500"), ...options }),
};

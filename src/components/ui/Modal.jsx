import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * Generic modal shell for quick-action flows (booking an appointment,
 * previewing a prescription) that don't warrant a full route change.
 * Mirrors ConfirmDialog's overlay/motion pattern so it reads as the
 * same product, just a bigger surface with custom content.
 */
export default function Modal({ open, title, subtitle, onClose, children, size = "md", footer }) {
  const WIDTHS = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 backdrop-blur-sm px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={onClose}
        >
          <motion.div
            className={cn(
              "w-full bg-white rounded-xl shadow-popover flex flex-col max-h-full",
              WIDTHS[size]
            )}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-ink-100 shrink-0">
              <div>
                <h3 className="text-base font-semibold text-ink-900">{title}</h3>
                {subtitle && <p className="mt-0.5 text-sm text-ink-400">{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                className="h-8 w-8 shrink-0 flex items-center justify-center rounded-lg text-ink-400 hover:bg-ink-50 hover:text-ink-600 transition-colors"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 py-4 overflow-y-auto scrollbar-thin">{children}</div>

            {footer && <div className="px-5 py-4 border-t border-ink-100 shrink-0">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

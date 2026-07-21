import { Construction } from "lucide-react";

/**
 * Stand-in for nav destinations not yet built. Keeps the sidebar
 * fully navigable from feature one instead of shipping dead links.
 */
export default function ComingSoon({ label }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 text-ink-400">
      <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
        <Construction className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="text-ink-900 font-medium">{label} is on the way</p>
      <p className="text-sm mt-1 max-w-xs">
        This module hasn't been built yet — it'll arrive in an upcoming feature drop.
      </p>
    </div>
  );
}

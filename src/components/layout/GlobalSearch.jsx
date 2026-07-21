// src/components/layout/GlobalSearch.jsx
//
// Sprint 5: replaces the inert search <input> that previously sat in
// Topbar.jsx with a working global search — patients, doctors,
// appointments, and prescriptions, searchable from anywhere in the
// app (see src/lib/globalSearch.js).

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, User, Stethoscope, CalendarClock, ClipboardList, X } from "lucide-react";
import { runGlobalSearch, hasAnyResults } from "../../lib/globalSearch";
import { cn } from "../../lib/cn";

const GROUPS = [
  { key: "patients", label: "Patients", icon: User },
  { key: "doctors", label: "Doctors", icon: Stethoscope },
  { key: "appointments", label: "Appointments", icon: CalendarClock },
  { key: "prescriptions", label: "Prescriptions", icon: ClipboardList },
];

export default function GlobalSearch() {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState(false);

  const results = runGlobalSearch(term);
  const showDropdown = open && term.trim().length > 0;

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(item) {
    navigate(item.to);
    setTerm("");
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative flex-1 max-w-md">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400 pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="search"
        placeholder="Search patients, doctors, appointments, prescriptions…"
        aria-label="Global search"
        value={term}
        onChange={(event) => {
          setTerm(event.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        className="w-full h-9 pl-9 pr-8 rounded-lg border border-ink-100 dark:border-white/10 bg-canvas dark:bg-white/5 text-sm text-ink-900 dark:text-ink-50 placeholder:text-ink-400 dark:placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-pine-500/30 focus:border-pine-500 focus:bg-white dark:focus:bg-ink-800 transition-colors"
      />
      {term && (
        <button
          onClick={() => setTerm("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full text-ink-400 hover:bg-ink-100"
          aria-label="Clear search"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}

      {showDropdown && (
        <div className="absolute left-0 right-0 mt-2 max-h-[70vh] overflow-y-auto scrollbar-thin bg-white dark:bg-ink-800 rounded-xl border border-ink-100 dark:border-white/10 shadow-popover z-40">
          {!hasAnyResults(results) ? (
            <p className="px-4 py-6 text-sm text-ink-400 dark:text-ink-300 text-center">
              No results for &ldquo;{term}&rdquo;
            </p>
          ) : (
            <div className="py-2">
              {GROUPS.map(({ key, label, icon: Icon }) => {
                const items = results[key];
                if (!items.length) return null;
                return (
                  <div key={key} className="px-2 py-1">
                    <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-400 dark:text-ink-300">
                      {label}
                    </p>
                    {items.map((item) => (
                      <button
                        key={`${item.type}-${item.id}`}
                        onClick={() => handleSelect(item)}
                        className={cn(
                          "w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-canvas/80 dark:hover:bg-white/5 transition-colors"
                        )}
                      >
                        <Icon className="h-4 w-4 text-ink-400 dark:text-ink-300 shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink-900 dark:text-ink-50 truncate">{item.title}</p>
                          <p className="text-xs text-ink-400 dark:text-ink-300 truncate">{item.subtitle}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

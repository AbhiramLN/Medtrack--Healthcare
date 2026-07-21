import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Card from "../../../components/ui/Card";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { getDoctors } from "../../doctors/data/doctorsStore";
import { STATUS_OPTIONS, SORT_OPTIONS } from "../utils/appointmentHelpers";

export default function AppointmentsToolbar({ filters, onFilterChange, activeFilterCount, onClearFilters }) {
  const [expanded, setExpanded] = useState(false);
  const doctors = useMemo(() => getDoctors(), []);

  function handleChange(key, value) {
    onFilterChange({ ...filters, [key]: value });
  }

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search by patient, doctor, ID, or department…"
            aria-label="Search appointments"
            value={filters.search}
            onChange={(event) => handleChange("search", event.target.value)}
          />
        </div>
        <Button
          variant={expanded ? "primary" : "secondary"}
          icon={SlidersHorizontal}
          onClick={() => setExpanded((value) => !value)}
          className="shrink-0"
        >
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/25 px-1 text-xs">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Select
                label="Status"
                placeholder="All statuses"
                value={filters.status}
                onChange={(event) => handleChange("status", event.target.value)}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>

              <Select
                label="Doctor"
                placeholder="All doctors"
                value={filters.doctorId}
                onChange={(event) => handleChange("doctorId", event.target.value)}
              >
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name}
                  </option>
                ))}
              </Select>

              <div>
                <label className="block text-sm font-medium text-ink-900 mb-1.5">Date</label>
                <input
                  type="date"
                  value={filters.date}
                  onChange={(event) => handleChange("date", event.target.value)}
                  className="w-full h-10 rounded-lg border border-ink-100 bg-white text-sm text-ink-900 px-3 focus:outline-none focus:ring-2 focus:ring-pine-500/30 focus:border-pine-500"
                />
              </div>

              <Select
                label="Sort by"
                value={filters.sortBy}
                onChange={(event) => handleChange("sortBy", event.target.value)}
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </div>

            {activeFilterCount > 0 && (
              <div className="mt-3 flex justify-end">
                <Button variant="ghost" size="sm" icon={X} onClick={onClearFilters}>
                  Clear filters
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

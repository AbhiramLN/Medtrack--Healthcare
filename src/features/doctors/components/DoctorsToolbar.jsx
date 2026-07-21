// src/features/doctors/components/DoctorsToolbar.jsx
//
// Search bar + collapsible advanced filters (department, specialization,
// availability, experience, sort). Department/specialization options are
// derived live from the current dataset (see uniqueOptionsFrom) so the
// filter list never drifts out of sync with what's actually on staff.

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Card from "../../../components/ui/Card";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import { AVAILABILITY_OPTIONS, EXPERIENCE_RANGE_OPTIONS, SORT_OPTIONS } from "../utils/doctorHelpers";

export default function DoctorsToolbar({
  filters,
  onFilterChange,
  activeFilterCount,
  onClearFilters,
  departmentOptions,
  specializationOptions,
}) {
  const [expanded, setExpanded] = useState(false);

  function handleChange(key, value) {
    onFilterChange({ ...filters, [key]: value });
  }

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <Input
            icon={Search}
            placeholder="Search by name, department, specialization, or email…"
            aria-label="Search doctors"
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
            <div className="mt-4 pt-4 border-t border-ink-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <Select
                label="Department"
                placeholder="All departments"
                value={filters.department}
                onChange={(event) => handleChange("department", event.target.value)}
              >
                {departmentOptions.map((department) => (
                  <option key={department} value={department}>
                    {department}
                  </option>
                ))}
              </Select>

              <Select
                label="Specialization"
                placeholder="All specializations"
                value={filters.specialization}
                onChange={(event) => handleChange("specialization", event.target.value)}
              >
                {specializationOptions.map((specialization) => (
                  <option key={specialization} value={specialization}>
                    {specialization}
                  </option>
                ))}
              </Select>

              <Select
                label="Availability"
                placeholder="All statuses"
                value={filters.availability}
                onChange={(event) => handleChange("availability", event.target.value)}
              >
                {AVAILABILITY_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>

              <Select
                label="Experience"
                placeholder="Any experience"
                value={filters.experienceRange}
                onChange={(event) => handleChange("experienceRange", event.target.value)}
              >
                {EXPERIENCE_RANGE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>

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

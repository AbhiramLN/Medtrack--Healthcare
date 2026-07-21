// src/features/patients/components/PatientsToolbar.jsx
//
// Search bar + collapsible advanced filters (status, gender, age,
// sort) for the Patients list. Collapsed by default so the common
// path — just search — stays uncluttered; expanding reveals the
// full filter set without navigating away.

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Card from "../../../components/ui/Card";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";
import {
  STATUS_OPTIONS,
  GENDER_OPTIONS,
  AGE_RANGE_OPTIONS,
  SORT_OPTIONS,
} from "../utils/patientHelpers";

export default function PatientsToolbar({ filters, onFilterChange, activeFilterCount, onClearFilters }) {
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
            placeholder="Search by name, patient ID, doctor, or phone…"
            aria-label="Search patients"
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
                label="Gender"
                placeholder="All genders"
                value={filters.gender}
                onChange={(event) => handleChange("gender", event.target.value)}
              >
                {GENDER_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>

              <Select
                label="Age"
                placeholder="All ages"
                value={filters.ageRange}
                onChange={(event) => handleChange("ageRange", event.target.value)}
              >
                {AGE_RANGE_OPTIONS.map((option) => (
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

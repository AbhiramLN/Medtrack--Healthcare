// src/features/patients/components/PatientsPagination.jsx
//
// Simple client-side pagination footer. Generic enough (page/total/
// onChange) that Doctors and Appointments tables can reuse the same
// pattern later without importing anything Patients-specific.

import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function PatientsPagination({ currentPage, totalPages, totalItems, pageSize, onPageChange }) {
  if (totalItems === 0) return null;

  const rangeStart = (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 border-t border-ink-100">
      <p className="text-sm text-ink-400">
        Showing <span className="font-medium text-ink-900">{rangeStart}–{rangeEnd}</span> of{" "}
        <span className="font-medium text-ink-900">{totalItems}</span> patients
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          icon={ChevronLeft}
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          Prev
        </Button>
        <span className="text-sm text-ink-600 px-1">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          variant="secondary"
          size="sm"
          icon={ChevronRight}
          iconPosition="right"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          Next
        </Button>
      </div>
    </div>
  );
}

// src/features/doctors/components/DoctorsPagination.jsx
//
// Client-side pagination footer, shared by both grid and table views.

import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "../../../components/ui/Button";

export default function DoctorsPagination({ currentPage, totalPages, totalItems, pageSize, onPageChange, className = "px-1 py-4" }) {
  if (totalItems === 0) return null;

  const rangeStart = (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${className}`}>
      <p className="text-sm text-ink-400">
        Showing <span className="font-medium text-ink-900">{rangeStart}–{rangeEnd}</span> of{" "}
        <span className="font-medium text-ink-900">{totalItems}</span> doctors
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

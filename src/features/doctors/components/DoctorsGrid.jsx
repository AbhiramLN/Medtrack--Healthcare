// src/features/doctors/components/DoctorsGrid.jsx

import { Stethoscope } from "lucide-react";
import Card from "../../../components/ui/Card";
import DoctorCard from "./DoctorCard";
import DoctorsPagination from "./DoctorsPagination";

export default function DoctorsGrid({
  doctors,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onView,
  onEdit,
  onDelete,
}) {
  if (totalItems === 0) {
    return (
      <Card className="flex flex-col items-center justify-center text-center py-16">
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Stethoscope className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">No doctors found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          Try adjusting your search or filters, or add a new doctor to the roster.
        </p>
      </Card>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} onView={onView} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
      <DoctorsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={onPageChange}
      />
    </div>
  );
}

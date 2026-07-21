// src/features/doctors/components/DoctorsTable.jsx

import { Eye, Pencil, Trash2, Stethoscope } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import DoctorsPagination from "./DoctorsPagination";
import { AVAILABILITY_CONFIG, formatConsultationHours } from "../utils/doctorHelpers";
import { getAssignedPatientCount } from "../utils/doctorPatientLinks";

export default function DoctorsTable({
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
    <Card padded={false} className="overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left bg-canvas/60">
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Doctor</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Department</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Specialization</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Experience</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Availability</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Patients</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Consultation Hours</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => {
              const availability = AVAILABILITY_CONFIG[doctor.availability] || AVAILABILITY_CONFIG.available;
              return (
                <tr key={doctor.id} className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors">
                  <td className="px-5 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Avatar name={doctor.name} size="sm" />
                      <div className="min-w-0">
                        <p className="font-medium text-ink-900 truncate">{doctor.name}</p>
                        <p className="text-xs text-ink-400 truncate">{doctor.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{doctor.department}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{doctor.specialization}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{doctor.experienceYears} yrs</td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge label={availability.label} tone={availability.tone} live={doctor.availability === "available"} />
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{getAssignedPatientCount(doctor.name)}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{formatConsultationHours(doctor.consultationHours)}</td>
                  <td className="px-5 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" icon={Eye} className="h-8 w-8 p-0" onClick={() => onView(doctor)} aria-label={`View ${doctor.name}`} />
                      <Button variant="ghost" icon={Pencil} className="h-8 w-8 p-0" onClick={() => onEdit(doctor)} aria-label={`Edit ${doctor.name}`} />
                      <Button
                        variant="ghost"
                        icon={Trash2}
                        className="h-8 w-8 p-0 text-coral-500 hover:bg-coral-50 hover:text-coral-600"
                        onClick={() => onDelete(doctor)}
                        aria-label={`Delete ${doctor.name}`}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <DoctorsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={onPageChange}
        className="px-5 py-4 border-t border-ink-100"
      />
    </Card>
  );
}

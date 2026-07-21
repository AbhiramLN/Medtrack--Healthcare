// src/features/patients/components/PatientsTable.jsx
//
// The core patient roster table. Follows the same card+table pattern
// as the dashboard's RecentAppointmentsTable (padded=false Card,
// horizontal scroll on small screens, StatusBadge for status) so the
// module reads as part of the same product, not a bolted-on CRUD grid.

import { Eye, Pencil, Trash2, Users } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import PatientsPagination from "./PatientsPagination";
import { STATUS_CONFIG, formatDate } from "../utils/patientHelpers";

export default function PatientsTable({
  patients,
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
          <Users className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">No patients found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          Try adjusting your search or filters, or add a new patient record.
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
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Patient</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Patient ID</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Age</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Gender</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Blood Group</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Assigned Doctor</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Last Visit</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Status</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => {
              const status = STATUS_CONFIG[patient.status] || STATUS_CONFIG.active;
              return (
                <tr
                  key={patient.id}
                  className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors"
                >
                  <td className="px-5 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Avatar name={patient.name} size="sm" />
                      <div className="min-w-0">
                        <p className="font-medium text-ink-900 truncate">{patient.name}</p>
                        <p className="text-xs text-ink-400 truncate">{patient.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-600 font-mono text-xs whitespace-nowrap">{patient.id}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{patient.age}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{patient.gender}</td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center justify-center h-6 min-w-9 rounded-md bg-ink-50 text-ink-700 text-xs font-semibold px-1.5">
                      {patient.bloodGroup}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{patient.assignedDoctor}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{formatDate(patient.lastVisit)}</td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge label={status.label} tone={status.tone} live={status.live} />
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        icon={Eye}
                        className="h-8 w-8 p-0"
                        onClick={() => onView(patient)}
                        aria-label={`View ${patient.name}`}
                      />
                      <Button
                        variant="ghost"
                        icon={Pencil}
                        className="h-8 w-8 p-0"
                        onClick={() => onEdit(patient)}
                        aria-label={`Edit ${patient.name}`}
                      />
                      <Button
                        variant="ghost"
                        icon={Trash2}
                        className="h-8 w-8 p-0 text-coral-500 hover:bg-coral-50 hover:text-coral-600"
                        onClick={() => onDelete(patient)}
                        aria-label={`Delete ${patient.name}`}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <PatientsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={onPageChange}
      />
    </Card>
  );
}

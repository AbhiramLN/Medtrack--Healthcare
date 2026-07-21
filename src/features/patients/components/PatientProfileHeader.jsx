// src/features/patients/components/PatientProfileHeader.jsx
//
// The banner card atop the Patient Details page: identity, status,
// and the quick vitals (age/gender/blood group) a clinician scans
// first, plus the primary Edit/Delete actions for this record.

import { Pencil, Trash2, Stethoscope, Droplet, Cake, FileText } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import { STATUS_CONFIG, formatDate } from "../utils/patientHelpers";

export default function PatientProfileHeader({ patient, onEdit, onDelete, onViewRecords }) {
  const status = STATUS_CONFIG[patient.status] || STATUS_CONFIG.active;

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
        <div className="flex items-start gap-4">
          <Avatar name={patient.name} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-ink-900">{patient.name}</h2>
              <StatusBadge label={status.label} tone={status.tone} live={status.live} />
            </div>
            <p className="text-sm text-ink-400 font-mono mt-0.5">{patient.id}</p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <Cake className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                {patient.age} yrs · {patient.gender}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Droplet className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                {patient.bloodGroup}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Stethoscope className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                {patient.assignedDoctor} · {patient.department}
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-400">Last visit {formatDate(patient.lastVisit)}</p>
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          {onViewRecords && (
            <Button variant="secondary" icon={FileText} onClick={onViewRecords}>
              Medical Record
            </Button>
          )}
          <Button variant="secondary" icon={Pencil} onClick={onEdit}>
            Edit
          </Button>
          <Button
            variant="danger"
            icon={Trash2}
            onClick={onDelete}
            aria-label="Delete patient"
          />
        </div>
      </div>
    </Card>
  );
}

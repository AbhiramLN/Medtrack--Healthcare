// src/features/doctors/components/AssignedPatientsList.jsx
//
// Pulls real patients from the Patients module (read-only) so this
// list reflects the same data Patients shows, rather than a
// disconnected mock count.

import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import StatusBadge from "../../../components/ui/StatusBadge";
import { getAssignedPatients } from "../utils/doctorPatientLinks";

const PATIENT_STATUS_TONES = {
  active: "pine",
  critical: "coral",
  recovering: "amber",
  discharged: "neutral",
};

export default function AssignedPatientsList({ doctorName }) {
  const patients = getAssignedPatients(doctorName);

  return (
    <Card>
      <CardHeader title="Assigned Patients" subtitle={`${patients.length} patient${patients.length === 1 ? "" : "s"} currently under this doctor's care`} />
      {patients.length === 0 ? (
        <p className="text-sm text-ink-400">No patients currently assigned.</p>
      ) : (
        <div className="space-y-1">
          {patients.map((patient) => (
            <Link
              key={patient.id}
              to={`/patients/${patient.id}`}
              className="flex items-center gap-3 py-2.5 border-b border-ink-100 last:border-0 hover:bg-canvas/70 -mx-2 px-2 rounded-lg transition-colors"
            >
              <Avatar name={patient.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink-900 truncate">{patient.name}</p>
                <p className="text-xs text-ink-400 font-mono">{patient.id}</p>
              </div>
              <StatusBadge label={patient.status} tone={PATIENT_STATUS_TONES[patient.status] || "neutral"} className="capitalize" />
              <ChevronRight className="h-4 w-4 text-ink-400 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}

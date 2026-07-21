// src/features/doctors/components/DoctorProfileHeader.jsx

import { Pencil, Trash2, GraduationCap, Clock, Building2 } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import { AVAILABILITY_CONFIG, formatConsultationHours } from "../utils/doctorHelpers";

export default function DoctorProfileHeader({ doctor, onEdit, onDelete }) {
  const availability = AVAILABILITY_CONFIG[doctor.availability] || AVAILABILITY_CONFIG.available;

  return (
    <Card>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
        <div className="flex items-start gap-4">
          <Avatar name={doctor.name} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold text-ink-900">{doctor.name}</h2>
              <StatusBadge label={availability.label} tone={availability.tone} live={doctor.availability === "available"} />
            </div>
            <p className="text-sm text-ink-400 font-mono mt-0.5">{doctor.id}</p>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-ink-600">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                {doctor.department} · {doctor.specialization}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                {formatConsultationHours(doctor.consultationHours)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-ink-400" aria-hidden="true" />
                {doctor.hospitalBranch || "—"}
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-400">{doctor.experienceYears} years of experience</p>
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          <Button variant="secondary" icon={Pencil} onClick={onEdit}>
            Edit
          </Button>
          <Button variant="danger" icon={Trash2} onClick={onDelete} aria-label="Delete doctor" />
        </div>
      </div>
    </Card>
  );
}

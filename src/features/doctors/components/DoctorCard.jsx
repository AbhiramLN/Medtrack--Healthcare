// src/features/doctors/components/DoctorCard.jsx
//
// Grid-view presentation of a doctor. Assigned-patient count is read
// live from the Patients store (read-only cross-module lookup) so it
// never drifts from what Patients actually shows.

import { motion } from "framer-motion";
import { Eye, Pencil, Trash2, GraduationCap, Users, Clock } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import { AVAILABILITY_CONFIG, formatConsultationHours } from "../utils/doctorHelpers";
import { getAssignedPatientCount } from "../utils/doctorPatientLinks";

export default function DoctorCard({ doctor, onView, onEdit, onDelete }) {
  const availability = AVAILABILITY_CONFIG[doctor.availability] || AVAILABILITY_CONFIG.available;
  const assignedCount = getAssignedPatientCount(doctor.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
    >
      <Card className="h-full flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar name={doctor.name} size="lg" />
            <div className="min-w-0">
              <p className="font-semibold text-ink-900 truncate">{doctor.name}</p>
              <p className="text-sm text-ink-400 truncate">{doctor.department}</p>
            </div>
          </div>
          <StatusBadge label={availability.label} tone={availability.tone} live={doctor.availability === "available"} />
        </div>

        <p className="mt-3 text-sm text-ink-600">{doctor.specialization}</p>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2 text-ink-600">
            <GraduationCap className="h-4 w-4 text-ink-400 shrink-0" aria-hidden="true" />
            {doctor.experienceYears} yrs experience
          </div>
          <div className="flex items-center gap-2 text-ink-600">
            <Users className="h-4 w-4 text-ink-400 shrink-0" aria-hidden="true" />
            {assignedCount} patients
          </div>
          <div className="flex items-center gap-2 text-ink-600 col-span-2">
            <Clock className="h-4 w-4 text-ink-400 shrink-0" aria-hidden="true" />
            {formatConsultationHours(doctor.consultationHours)}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-ink-100 flex items-center justify-end gap-1">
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
      </Card>
    </motion.div>
  );
}

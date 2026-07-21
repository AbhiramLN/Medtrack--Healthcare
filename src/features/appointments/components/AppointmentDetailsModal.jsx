import { Link } from "react-router-dom";
import { Calendar, Clock, Stethoscope, FileText, User } from "lucide-react";
import Modal from "../../../components/ui/Modal";
import StatusBadge from "../../../components/ui/StatusBadge";
import Button from "../../../components/ui/Button";
import { STATUS_CONFIG, formatDate, formatTime12h } from "../utils/appointmentHelpers";

export default function AppointmentDetailsModal({ appointment, onClose, onEdit }) {
  if (!appointment) return null;
  const status = STATUS_CONFIG[appointment.status] || STATUS_CONFIG.pending;

  return (
    <Modal
      open={!!appointment}
      onClose={onClose}
      title={`Appointment ${appointment.id}`}
      subtitle={appointment.department}
      footer={
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button variant="primary" onClick={() => onEdit(appointment)}>
            Edit Appointment
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <StatusBadge label={status.label} tone={status.tone} live={status.live} />
          <span className="text-xs text-ink-400">{appointment.type}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-start gap-2.5">
            <User className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-ink-400">Patient</p>
              <Link to={`/patients/${appointment.patientId}`} className="text-sm font-medium text-pine-600 hover:underline">
                {appointment.patientName}
              </Link>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Stethoscope className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-ink-400">Doctor</p>
              <Link to={`/doctors/${appointment.doctorId}`} className="text-sm font-medium text-pine-600 hover:underline">
                {appointment.doctorName}
              </Link>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Calendar className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-ink-400">Date</p>
              <p className="text-sm font-medium text-ink-900">{formatDate(appointment.date)}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs text-ink-400">Time</p>
              <p className="text-sm font-medium text-ink-900">{formatTime12h(appointment.time)}</p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 pt-2 border-t border-ink-100">
          <FileText className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs text-ink-400">Reason for Visit</p>
            <p className="text-sm text-ink-900">{appointment.reason || "Not specified"}</p>
          </div>
        </div>

        {appointment.notes && (
          <div className="rounded-lg bg-canvas p-3">
            <p className="text-xs text-ink-400 mb-1">Notes</p>
            <p className="text-sm text-ink-600">{appointment.notes}</p>
          </div>
        )}
      </div>
    </Modal>
  );
}

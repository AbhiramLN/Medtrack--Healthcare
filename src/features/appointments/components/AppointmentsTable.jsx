import { CalendarClock, Pencil, Trash2, XCircle } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import EmptyState from "../../../components/ui/EmptyState";
import AppointmentsPagination from "./AppointmentsPagination";
import { STATUS_CONFIG, formatDate, formatTime12h } from "../utils/appointmentHelpers";

export default function AppointmentsTable({
  appointments,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onEdit,
  onReschedule,
  onCancel,
  onDelete,
  onView,
}) {
  if (totalItems === 0) {
    return (
      <EmptyState
        icon={CalendarClock}
        title="No appointments found"
        description="Try adjusting your search or filters, or book a new appointment."
      />
    );
  }

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left bg-canvas/60">
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Patient</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Doctor</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Department</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Date &amp; Time</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Type</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Status</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => {
              const status = STATUS_CONFIG[appt.status] || STATUS_CONFIG.pending;
              const locked = appt.status === "completed" || appt.status === "cancelled";
              return (
                <tr
                  key={appt.id}
                  className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors cursor-pointer"
                  onClick={() => onView?.(appt)}
                >
                  <td className="px-5 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Avatar name={appt.patientName} size="sm" />
                      <div className="min-w-0">
                        <p className="font-medium text-ink-900 truncate">{appt.patientName}</p>
                        <p className="text-xs text-ink-400 font-mono truncate">{appt.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{appt.doctorName}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{appt.department}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">
                    {formatDate(appt.date)} · {formatTime12h(appt.time)}
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{appt.type}</td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge label={status.label} tone={status.tone} live={status.live} />
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-right" onClick={(event) => event.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        icon={Pencil}
                        className="h-8 w-8 p-0"
                        onClick={() => onEdit(appt)}
                        aria-label={`Edit appointment for ${appt.patientName}`}
                      />
                      <Button
                        variant="ghost"
                        icon={CalendarClock}
                        className="h-8 w-8 p-0"
                        disabled={locked}
                        onClick={() => onReschedule(appt)}
                        aria-label={`Reschedule appointment for ${appt.patientName}`}
                      />
                      <Button
                        variant="ghost"
                        icon={XCircle}
                        className="h-8 w-8 p-0 text-amber-500 hover:bg-amber-50 hover:text-amber-600"
                        disabled={locked}
                        onClick={() => onCancel(appt)}
                        aria-label={`Cancel appointment for ${appt.patientName}`}
                      />
                      <Button
                        variant="ghost"
                        icon={Trash2}
                        className="h-8 w-8 p-0 text-coral-500 hover:bg-coral-50 hover:text-coral-600"
                        onClick={() => onDelete(appt)}
                        aria-label={`Delete appointment for ${appt.patientName}`}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <AppointmentsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={onPageChange}
      />
    </Card>
  );
}

// src/features/appointments/AppointmentsListPage.jsx
//
// Route: "/appointments" (see src/App.jsx). Replaces the Sprint 4
// ComingSoon placeholder. Owns list state (search, filters,
// pagination), the book/edit/reschedule modal, and cancel/delete
// confirmations — mirrors PatientsListPage's thin-controller pattern.

import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import { CalendarPlus } from "lucide-react";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Modal from "../../components/ui/Modal";
import AppointmentsToolbar from "./components/AppointmentsToolbar";
import AppointmentsTable from "./components/AppointmentsTable";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentDetailsModal from "./components/AppointmentDetailsModal";
import {
  getAppointments,
  addAppointment,
  updateAppointment,
  setAppointmentStatus,
  deleteAppointment,
} from "./data/appointmentsStore";
import { filterAndSortAppointments, emptyAppointmentForm } from "./utils/appointmentHelpers";

const PAGE_SIZE = 8;

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  doctorId: "",
  date: "",
  sortBy: "date-asc",
};

export default function AppointmentsListPage() {
  const [appointments, setAppointments] = useState(() => getAppointments());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [modalMode, setModalMode] = useState(null); // "book" | "edit" | "reschedule"
  const [activeAppointment, setActiveAppointment] = useState(null);
  const [viewingAppointment, setViewingAppointment] = useState(null);
  const [pendingCancel, setPendingCancel] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [busy, setBusy] = useState(false);

  const filteredAppointments = useMemo(
    () => filterAndSortAppointments(appointments, filters),
    [appointments, filters]
  );

  const totalPages = Math.max(1, Math.ceil(filteredAppointments.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedAppointments = filteredAppointments.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeFilterCount = ["status", "doctorId", "date"].filter((key) => filters[key]).length;

  function handleFilterChange(nextFilters) {
    setFilters(nextFilters);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  }

  function openBookModal() {
    setActiveAppointment(null);
    setModalMode("book");
  }

  function openEditModal(appointment) {
    setActiveAppointment(appointment);
    setModalMode("edit");
    setViewingAppointment(null);
  }

  function openRescheduleModal(appointment) {
    setActiveAppointment(appointment);
    setModalMode("reschedule");
  }

  function closeModal() {
    setModalMode(null);
    setActiveAppointment(null);
  }

  function handleFormSubmit(data) {
    if (modalMode === "book") {
      addAppointment(data);
      toast.success(`Appointment booked for ${data.patientName} with ${data.doctorName}.`);
    } else {
      updateAppointment(activeAppointment.id, data);
      toast.success(
        modalMode === "reschedule"
          ? `Appointment rescheduled to ${data.date} at ${data.time}.`
          : `Appointment ${activeAppointment.id} has been updated.`
      );
    }
    setAppointments(getAppointments());
    closeModal();
  }

  function handleConfirmCancel() {
    if (!pendingCancel) return;
    setBusy(true);
    setAppointmentStatus(pendingCancel.id, "cancelled");
    setAppointments(getAppointments());
    setBusy(false);
    toast.success(`Appointment for ${pendingCancel.patientName} has been cancelled.`);
    setPendingCancel(null);
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setBusy(true);
    const updated = deleteAppointment(pendingDelete.id);
    setAppointments(updated);
    setBusy(false);
    toast.success(`Appointment ${pendingDelete.id} has been removed.`);
    setPendingDelete(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">Appointments</h1>
          <p className="mt-1 text-sm text-ink-400">
            {appointments.length} appointments — book, reschedule, and track visits across every department.
          </p>
        </div>
        <Button variant="primary" icon={CalendarPlus} onClick={openBookModal}>
          Book Appointment
        </Button>
      </div>

      <AppointmentsToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        activeFilterCount={activeFilterCount}
        onClearFilters={handleClearFilters}
      />

      <AppointmentsTable
        appointments={pagedAppointments}
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredAppointments.length}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
        onView={(appt) => setViewingAppointment(appt)}
        onEdit={openEditModal}
        onReschedule={openRescheduleModal}
        onCancel={(appt) => setPendingCancel(appt)}
        onDelete={(appt) => setPendingDelete(appt)}
      />

      <Modal
        open={modalMode === "book"}
        onClose={closeModal}
        title="Book Appointment"
        subtitle="Schedule a new visit for a patient"
        size="lg"
      >
        <AppointmentForm
          initialData={emptyAppointmentForm()}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          submitLabel="Book Appointment"
        />
      </Modal>

      <Modal
        open={modalMode === "edit" || modalMode === "reschedule"}
        onClose={closeModal}
        title={modalMode === "reschedule" ? "Reschedule Appointment" : "Edit Appointment"}
        subtitle={activeAppointment ? `${activeAppointment.patientName} · ${activeAppointment.id}` : ""}
        size="lg"
      >
        {activeAppointment && (
          <AppointmentForm
            initialData={activeAppointment}
            excludeId={activeAppointment.id}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
            submitLabel={modalMode === "reschedule" ? "Confirm Reschedule" : "Save Changes"}
          />
        )}
      </Modal>

      <AppointmentDetailsModal
        appointment={viewingAppointment}
        onClose={() => setViewingAppointment(null)}
        onEdit={(appt) => {
          setViewingAppointment(null);
          openEditModal(appt);
        }}
      />

      <ConfirmDialog
        open={!!pendingCancel}
        title="Cancel this appointment?"
        description={
          pendingCancel
            ? `This will mark the ${pendingCancel.type.toLowerCase()} for ${pendingCancel.patientName} on ${pendingCancel.date} as cancelled. The record is kept for reference.`
            : ""
        }
        confirmLabel="Cancel Appointment"
        tone="danger"
        loading={busy}
        onConfirm={handleConfirmCancel}
        onCancel={() => setPendingCancel(null)}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this appointment?"
        description={
          pendingDelete
            ? `This will permanently remove the appointment ${pendingDelete.id} for ${pendingDelete.patientName}. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Appointment"
        loading={busy}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

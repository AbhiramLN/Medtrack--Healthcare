// src/features/appointments/utils/appointmentHelpers.js
//
// Shared constants + pure functions for the Appointments module.
// Mirrors the shape of patients/utils/patientHelpers.js and
// doctors/utils/doctorHelpers.js: status/tone mapping, option lists,
// the search/filter/sort pipeline for the list page, and form
// validation (including the double-booking guard). Framework-free.

export const STATUS_CONFIG = {
  pending: { label: "Pending", tone: "amber" },
  confirmed: { label: "Confirmed", tone: "pine" },
  completed: { label: "Completed", tone: "neutral" },
  cancelled: { label: "Cancelled", tone: "coral" },
};

export const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export const APPOINTMENT_TYPES = ["Consultation", "Follow-up", "Check-up", "Procedure", "Lab Review"];

export const SORT_OPTIONS = [
  { value: "date-asc", label: "Date (Soonest first)" },
  { value: "date-desc", label: "Date (Latest first)" },
  { value: "patient-asc", label: "Patient (A → Z)" },
  { value: "doctor-asc", label: "Doctor (A → Z)" },
];

/** 30-minute slots between 09:00 and 17:30, matching typical consultation hours across the Doctors module. */
export const TIME_SLOTS = (() => {
  const slots = [];
  for (let hour = 9; hour <= 17; hour += 1) {
    for (const minute of [0, 30]) {
      if (hour === 17 && minute === 30) continue;
      const hh = String(hour).padStart(2, "0");
      const mm = String(minute).padStart(2, "0");
      slots.push(`${hh}:${mm}`);
    }
  }
  return slots;
})();

export function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", options);
}

/** Formats a 24-hour "HH:mm" string as 12-hour "h:mm AM/PM". */
export function formatTime12h(value) {
  if (!value) return "—";
  const [hoursStr, minutesStr] = value.split(":");
  const hours = parseInt(hoursStr, 10);
  if (Number.isNaN(hours)) return value;
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHours}:${minutesStr} ${period}`;
}

export function toISODate(date) {
  return date.toISOString().slice(0, 10);
}

export function todayISODate() {
  return toISODate(new Date());
}

export function isPastSlot(date, time) {
  if (!date || !time) return false;
  const slot = new Date(`${date}T${time}:00`);
  return slot.getTime() < Date.now();
}

/**
 * Runs the full search → filter → sort pipeline used by the
 * Appointments list page.
 */
export function filterAndSortAppointments(
  appointments,
  { search = "", status = "", doctorId = "", date = "", sortBy = "date-asc" } = {}
) {
  const term = search.trim().toLowerCase();

  let result = appointments.filter((appt) => {
    const matchesSearch =
      !term ||
      appt.patientName.toLowerCase().includes(term) ||
      appt.doctorName.toLowerCase().includes(term) ||
      appt.id.toLowerCase().includes(term) ||
      appt.department.toLowerCase().includes(term);

    const matchesStatus = !status || appt.status === status;
    const matchesDoctor = !doctorId || appt.doctorId === doctorId;
    const matchesDate = !date || appt.date === date;

    return matchesSearch && matchesStatus && matchesDoctor && matchesDate;
  });

  result = [...result].sort((a, b) => {
    switch (sortBy) {
      case "date-desc":
        return `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`);
      case "patient-asc":
        return a.patientName.localeCompare(b.patientName);
      case "doctor-asc":
        return a.doctorName.localeCompare(b.doctorName);
      case "date-asc":
      default:
        return `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`);
    }
  });

  return result;
}

/**
 * Validates the Book/Edit Appointment form. `existingAppointments` +
 * `excludeId` power the double-booking guard: the same doctor cannot
 * hold two non-cancelled appointments in the same date/time slot.
 */
export function validateAppointmentForm(form, existingAppointments = [], excludeId = null) {
  const errors = {};

  if (!form.patientId) errors.patientId = "Select a patient.";
  if (!form.doctorId) errors.doctorId = "Select a doctor.";
  if (!form.date) errors.date = "Select a date.";
  if (!form.time) errors.time = "Select a time slot.";
  if (!form.type) errors.type = "Select an appointment type.";
  if (!form.status) errors.status = "Select a status.";

  if (form.date && form.time && form.doctorId) {
    const clash = existingAppointments.find(
      (appt) =>
        appt.id !== excludeId &&
        appt.doctorId === form.doctorId &&
        appt.date === form.date &&
        appt.time === form.time &&
        appt.status !== "cancelled"
    );
    if (clash) {
      errors.time = `${form.doctorName || "This doctor"} already has an appointment at this time. Choose a different slot.`;
    }
  }

  return errors;
}

export function emptyAppointmentForm(defaults = {}) {
  return {
    patientId: "",
    patientName: "",
    doctorId: "",
    doctorName: "",
    department: "",
    date: todayISODate(),
    time: "",
    type: "Consultation",
    status: "pending",
    reason: "",
    notes: "",
    ...defaults,
  };
}

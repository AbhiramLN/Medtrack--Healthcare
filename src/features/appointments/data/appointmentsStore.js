// src/features/appointments/data/appointmentsStore.js
//
// LocalStorage-backed persistence for appointments. Mirrors
// src/features/patients/data/patientsStore.js and
// src/features/doctors/data/doctorsStore.js (same read-on-mount /
// write-on-action model), plus one Appointments-specific helper —
// isSlotTaken — used by the booking form to block double-booking a
// doctor before the user even submits.

import { generateMockAppointments } from "./mockAppointments";

const STORAGE_KEY = "medtrack_appointments";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(appointments) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  } catch {
    // Storage unavailable (e.g. private browsing) — fail silently,
    // the in-memory seed still lets the UI function for this session.
  }
}

function seedStorage() {
  const seeded = generateMockAppointments();
  writeStorage(seeded);
  return seeded;
}

/** Returns every appointment, seeding localStorage from generated mock data on first run. */
export function getAppointments() {
  const stored = readStorage();
  if (stored) return stored;
  return seedStorage();
}

/** Returns a single appointment by id, or null if not found. */
export function getAppointmentById(id) {
  return getAppointments().find((appt) => appt.id === id) || null;
}

/** Produces the next sequential AP-#### id from the current dataset. */
export function generateAppointmentId(appointments) {
  const numericIds = appointments
    .map((appt) => parseInt(String(appt.id).replace("AP-", ""), 10))
    .filter((num) => !Number.isNaN(num));
  const next = (numericIds.length ? Math.max(...numericIds) : 3000) + 1;
  return `AP-${next}`;
}

/**
 * True if the given doctor already has a non-cancelled appointment in
 * this date/time slot. Pass `excludeId` when checking during an edit
 * so the appointment being edited doesn't clash with itself.
 */
export function isSlotTaken(doctorId, date, time, excludeId = null) {
  return getAppointments().some(
    (appt) =>
      appt.id !== excludeId &&
      appt.doctorId === doctorId &&
      appt.date === date &&
      appt.time === time &&
      appt.status !== "cancelled"
  );
}

/** Adds a new appointment and persists it. Returns the created record. */
export function addAppointment(data) {
  const appointments = getAppointments();
  const newAppointment = {
    ...data,
    id: generateAppointmentId(appointments),
    createdAt: new Date().toISOString(),
  };
  writeStorage([newAppointment, ...appointments]);
  return newAppointment;
}

/** Updates an existing appointment by id and persists the change. */
export function updateAppointment(id, data) {
  const appointments = getAppointments();
  const updated = appointments.map((appt) => (appt.id === id ? { ...appt, ...data, id } : appt));
  writeStorage(updated);
  return updated.find((appt) => appt.id === id) || null;
}

/** Shorthand for setting just the status (used by Cancel actions). */
export function setAppointmentStatus(id, status) {
  return updateAppointment(id, { status });
}

/** Removes an appointment by id and persists the change. */
export function deleteAppointment(id) {
  const appointments = getAppointments();
  const updated = appointments.filter((appt) => appt.id !== id);
  writeStorage(updated);
  return updated;
}

// src/features/doctors/data/doctorsStore.js
//
// LocalStorage-backed persistence for doctors. Mirrors
// src/features/patients/data/patientsStore.js exactly (same read-on-
// mount / write-on-action model) so the two modules stay consistent
// without sharing a runtime dependency — Doctors stays self-contained
// per this sprint's scope.

import { mockDoctors } from "./mockDoctors";

const STORAGE_KEY = "medtrack_doctors";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(doctors) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doctors));
  } catch {
    // Storage unavailable (e.g. private browsing) — fail silently,
    // the in-memory seed still lets the UI function for this session.
  }
}

function seedStorage() {
  writeStorage(mockDoctors);
  return mockDoctors;
}

/** Returns every doctor, seeding localStorage from mock data on first run. */
export function getDoctors() {
  const stored = readStorage();
  if (stored) return stored;
  return seedStorage();
}

/** Returns a single doctor by id, or null if not found. */
export function getDoctorById(id) {
  return getDoctors().find((doctor) => doctor.id === id) || null;
}

/** Produces the next sequential DR-#### id from the current dataset. */
export function generateDoctorId(doctors) {
  const numericIds = doctors
    .map((doctor) => parseInt(String(doctor.id).replace("DR-", ""), 10))
    .filter((num) => !Number.isNaN(num));
  const next = (numericIds.length ? Math.max(...numericIds) : 2000) + 1;
  return `DR-${next}`;
}

/** Adds a new doctor record and persists it. Returns the created record. */
export function addDoctor(data) {
  const doctors = getDoctors();
  const newDoctor = {
    ...data,
    id: generateDoctorId(doctors),
    createdAt: new Date().toISOString(),
  };
  writeStorage([newDoctor, ...doctors]);
  return newDoctor;
}

/** Updates an existing doctor by id and persists the change. */
export function updateDoctor(id, data) {
  const doctors = getDoctors();
  const updated = doctors.map((doctor) =>
    doctor.id === id ? { ...doctor, ...data, id } : doctor
  );
  writeStorage(updated);
  return updated.find((doctor) => doctor.id === id) || null;
}

/** Removes a doctor by id and persists the change. */
export function deleteDoctor(id) {
  const doctors = getDoctors();
  const updated = doctors.filter((doctor) => doctor.id !== id);
  writeStorage(updated);
  return updated;
}

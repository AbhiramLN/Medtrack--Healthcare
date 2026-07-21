// src/features/patients/data/patientsStore.js
//
// LocalStorage-backed persistence for patients. Kept as a thin data
// layer with a plain-function API (not a hook) so both list, details,
// and form pages can read/write without needing a shared context —
// each route already remounts fresh on navigation, so a simple
// read-on-mount / write-on-action model is enough for this sprint.
// Swapping this for real REST calls later only touches this file.

import { mockPatients } from "./mockPatients";

const STORAGE_KEY = "medtrack_patients";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(patients) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(patients));
  } catch {
    // Storage unavailable (e.g. private browsing) — fail silently,
    // the in-memory seed still lets the UI function for this session.
  }
}

function seedStorage() {
  writeStorage(mockPatients);
  return mockPatients;
}

/** Returns every patient, seeding localStorage from mock data on first run. */
export function getPatients() {
  const stored = readStorage();
  if (stored) return stored;
  return seedStorage();
}

/** Returns a single patient by id, or null if not found. */
export function getPatientById(id) {
  return getPatients().find((patient) => patient.id === id) || null;
}

/** Produces the next sequential PT-#### id from the current dataset. */
export function generatePatientId(patients) {
  const numericIds = patients
    .map((patient) => parseInt(String(patient.id).replace("PT-", ""), 10))
    .filter((num) => !Number.isNaN(num));
  const next = (numericIds.length ? Math.max(...numericIds) : 1000) + 1;
  return `PT-${next}`;
}

/** Adds a new patient record and persists it. Returns the created record. */
export function addPatient(data) {
  const patients = getPatients();
  const newPatient = {
    ...data,
    id: generatePatientId(patients),
    createdAt: new Date().toISOString(),
  };
  writeStorage([newPatient, ...patients]);
  return newPatient;
}

/** Updates an existing patient by id and persists the change. */
export function updatePatient(id, data) {
  const patients = getPatients();
  const updated = patients.map((patient) =>
    patient.id === id ? { ...patient, ...data, id } : patient
  );
  writeStorage(updated);
  return updated.find((patient) => patient.id === id) || null;
}

/** Removes a patient by id and persists the change. */
export function deletePatient(id) {
  const patients = getPatients();
  const updated = patients.filter((patient) => patient.id !== id);
  writeStorage(updated);
  return updated;
}

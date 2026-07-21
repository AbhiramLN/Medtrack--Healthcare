// src/features/prescriptions/data/prescriptionsStore.js
//
// LocalStorage-backed persistence for prescriptions. Mirrors the
// other modules' store shape exactly (read-on-mount / write-on-
// action, plain-function API).

import { mockPrescriptions } from "./mockPrescriptions";

const STORAGE_KEY = "medtrack_prescriptions";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(prescriptions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prescriptions));
  } catch {
    // Storage unavailable — fail silently, the in-memory seed still works for this session.
  }
}

function seedStorage() {
  writeStorage(mockPrescriptions);
  return mockPrescriptions;
}

/** Returns every prescription, seeding localStorage from mock data on first run. */
export function getPrescriptions() {
  const stored = readStorage();
  if (stored) return stored;
  return seedStorage();
}

/** Returns a single prescription by id, or null if not found. */
export function getPrescriptionById(id) {
  return getPrescriptions().find((rx) => rx.id === id) || null;
}

/** Returns every prescription written for a given patient, most recent first. */
export function getPrescriptionsForPatient(patientId) {
  return getPrescriptions()
    .filter((rx) => rx.patientId === patientId)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

/** Produces the next sequential RX-#### id from the current dataset. */
export function generatePrescriptionId(prescriptions) {
  const numericIds = prescriptions
    .map((rx) => parseInt(String(rx.id).replace("RX-", ""), 10))
    .filter((num) => !Number.isNaN(num));
  const next = (numericIds.length ? Math.max(...numericIds) : 4000) + 1;
  return `RX-${next}`;
}

/** Adds a new prescription and persists it. Returns the created record. */
export function addPrescription(data) {
  const prescriptions = getPrescriptions();
  const newPrescription = {
    ...data,
    id: generatePrescriptionId(prescriptions),
    createdAt: new Date().toISOString(),
  };
  writeStorage([newPrescription, ...prescriptions]);
  return newPrescription;
}

/** Updates an existing prescription by id and persists the change. */
export function updatePrescription(id, data) {
  const prescriptions = getPrescriptions();
  const updated = prescriptions.map((rx) => (rx.id === id ? { ...rx, ...data, id } : rx));
  writeStorage(updated);
  return updated.find((rx) => rx.id === id) || null;
}

/** Removes a prescription by id and persists the change. */
export function deletePrescription(id) {
  const prescriptions = getPrescriptions();
  const updated = prescriptions.filter((rx) => rx.id !== id);
  writeStorage(updated);
  return updated;
}

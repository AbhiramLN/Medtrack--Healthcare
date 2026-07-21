// src/features/patients/data/emrStore.js
//
// LocalStorage-backed Electronic Medical Record store, keyed by
// patient id. Deliberately kept separate from patientsStore.js
// (Sprint 3) rather than bolted onto the core patient record shape —
// this way the existing Patients module (list/table/form/validation)
// is never touched, and EMR is purely additive, cross-referenced data
// keyed off a patient's existing id. First read for a given patient
// seeds a believable record derived from their existing
// medicalHistory/lastVisit so the timeline isn't empty on first view.

import { getPatientById } from "./patientsStore";

const STORAGE_KEY = "medtrack_emr";

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeAll(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Storage unavailable — fail silently, the in-memory seed still works for this session.
  }
}

const VISIT_TYPES = ["Consultation", "Follow-up", "Lab Review", "Procedure"];

function seedRecordFor(patient) {
  const conditions = patient.medicalHistory?.length ? patient.medicalHistory : [];
  const visitHistory = conditions.map((entry, index) => ({
    id: `${patient.id}-V${index + 1}`,
    date: entry.diagnosedOn || patient.lastVisit,
    doctor: patient.assignedDoctor,
    department: patient.department,
    type: VISIT_TYPES[index % VISIT_TYPES.length],
    diagnosis: entry.condition,
    notes: entry.notes || "No additional notes recorded.",
  }));

  if (visitHistory.length === 0) {
    visitHistory.push({
      id: `${patient.id}-V1`,
      date: patient.lastVisit,
      doctor: patient.assignedDoctor,
      department: patient.department,
      type: "Consultation",
      diagnosis: "Routine check-up",
      notes: "No significant findings. Advised routine follow-up in 6 months.",
    });
  }

  return {
    patientId: patient.id,
    heightCm: 150 + ((patient.name.length * 7) % 45),
    weightKg: 48 + ((patient.name.length * 3) % 42),
    doctorNotes: [
      {
        id: `${patient.id}-N1`,
        date: patient.lastVisit,
        doctor: patient.assignedDoctor,
        note: `Patient reviewed for ${(conditions[0]?.condition || "general wellness").toLowerCase()}. Continue current care plan and monitor at next visit.`,
      },
    ],
    visitHistory: visitHistory.sort((a, b) => new Date(b.date) - new Date(a.date)),
  };
}

/** Returns the EMR for a patient, seeding a believable record on first read. */
export function getEMR(patientId) {
  const all = readAll();
  if (all[patientId]) return all[patientId];

  const patient = getPatientById(patientId);
  if (!patient) return null;

  const seeded = seedRecordFor(patient);
  all[patientId] = seeded;
  writeAll(all);
  return seeded;
}

/** Updates vitals (height/weight) for a patient's EMR. */
export function updateVitals(patientId, { heightCm, weightKg }) {
  const all = readAll();
  const current = all[patientId] || getEMR(patientId);
  all[patientId] = { ...current, heightCm, weightKg };
  writeAll(all);
  return all[patientId];
}

/** Appends a new doctor's note to a patient's EMR. */
export function addDoctorNote(patientId, { doctor, note }) {
  const all = readAll();
  const current = all[patientId] || getEMR(patientId);
  const entry = { id: `${patientId}-N${Date.now()}`, date: new Date().toISOString().slice(0, 10), doctor, note };
  const updated = { ...current, doctorNotes: [entry, ...(current.doctorNotes || [])] };
  all[patientId] = updated;
  writeAll(all);
  return updated;
}

/** Appends a new visit entry to a patient's EMR timeline. */
export function addVisitEntry(patientId, visit) {
  const all = readAll();
  const current = all[patientId] || getEMR(patientId);
  const entry = { id: `${patientId}-V${Date.now()}`, ...visit };
  const updated = {
    ...current,
    visitHistory: [entry, ...(current.visitHistory || [])].sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    ),
  };
  all[patientId] = updated;
  writeAll(all);
  return updated;
}

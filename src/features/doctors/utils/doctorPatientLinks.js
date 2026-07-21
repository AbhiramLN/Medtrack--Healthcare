// src/features/doctors/utils/doctorPatientLinks.js
//
// The Doctors module is otherwise self-contained, but "Assigned
// Patients" needs to reflect real data rather than a fabricated
// count. This is a deliberate, read-only import from the Patients
// module (Sprint 3) — nothing here writes to or modifies the patients
// store or any of its files.

import { getPatients } from "../../patients/data/patientsStore";

/** Returns every patient currently assigned to the given doctor name. */
export function getAssignedPatients(doctorName) {
  try {
    return getPatients().filter((patient) => patient.assignedDoctor === doctorName);
  } catch {
    return [];
  }
}

/** Returns just the count — used on cards/table rows where the full list isn't needed. */
export function getAssignedPatientCount(doctorName) {
  return getAssignedPatients(doctorName).length;
}

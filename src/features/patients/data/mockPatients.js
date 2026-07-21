// src/features/patients/data/mockPatients.js
//
// Pre-deployment cleanup: all demo/sample patient records have been
// removed. The Patients module now starts from a genuinely empty
// state — patientsStore.js seeds localStorage with this empty array
// on first run, and the UI shows its "No Patients Found" empty state
// (see PatientsTable.jsx) until a real patient is added via
// AddPatientPage. Shape mirrors what the eventual Spring Boot
// endpoint will return:
//   GET /api/patients

export const mockPatients = [];

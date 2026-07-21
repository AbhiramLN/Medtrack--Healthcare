// src/features/appointments/data/mockAppointments.js
//
// Pre-deployment cleanup: the demo appointment generator has been
// removed. The Appointments module now starts from a genuinely empty
// state — appointmentsStore.js seeds localStorage with an empty
// array on first run, and the UI shows its "No appointments found"
// empty state until a real appointment is booked.

export function generateMockAppointments() {
  return [];
}

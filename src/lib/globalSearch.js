// src/lib/globalSearch.js
//
// Aggregates a single search term across every module's store so the
// Topbar can offer one global search box instead of separate
// per-module search fields. Read-only — never writes to any store.

import { getPatients } from "../features/patients/data/patientsStore";
import { getDoctors } from "../features/doctors/data/doctorsStore";
import { getAppointments } from "../features/appointments/data/appointmentsStore";
import { getPrescriptions } from "../features/prescriptions/data/prescriptionsStore";

const MAX_PER_GROUP = 4;

export function runGlobalSearch(term) {
  const query = term.trim().toLowerCase();
  if (!query) return { patients: [], doctors: [], appointments: [], prescriptions: [] };

  const patients = getPatients()
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.id.toLowerCase().includes(query) ||
        p.phone?.toLowerCase().includes(query)
    )
    .slice(0, MAX_PER_GROUP)
    .map((p) => ({ type: "patient", id: p.id, title: p.name, subtitle: `${p.id} · ${p.assignedDoctor}`, to: `/patients/${p.id}` }));

  const doctors = getDoctors()
    .filter((d) => d.name.toLowerCase().includes(query) || d.department.toLowerCase().includes(query))
    .slice(0, MAX_PER_GROUP)
    .map((d) => ({ type: "doctor", id: d.id, title: d.name, subtitle: `${d.department} · ${d.specialization}`, to: `/doctors/${d.id}` }));

  const appointments = getAppointments()
    .filter(
      (a) =>
        a.patientName.toLowerCase().includes(query) ||
        a.doctorName.toLowerCase().includes(query) ||
        a.id.toLowerCase().includes(query)
    )
    .slice(0, MAX_PER_GROUP)
    .map((a) => ({
      type: "appointment",
      id: a.id,
      title: `${a.patientName} with ${a.doctorName}`,
      subtitle: `${a.date} · ${a.time} · ${a.status}`,
      to: "/appointments",
    }));

  const prescriptions = getPrescriptions()
    .filter(
      (rx) =>
        rx.patientName.toLowerCase().includes(query) ||
        rx.doctorName.toLowerCase().includes(query) ||
        rx.medicines.some((m) => m.name.toLowerCase().includes(query))
    )
    .slice(0, MAX_PER_GROUP)
    .map((rx) => ({ type: "prescription", id: rx.id, title: `${rx.id} — ${rx.patientName}`, subtitle: `${rx.doctorName} · ${rx.date}`, to: `/prescriptions/${rx.id}` }));

  return { patients, doctors, appointments, prescriptions };
}

export function hasAnyResults(results) {
  return Object.values(results).some((group) => group.length > 0);
}

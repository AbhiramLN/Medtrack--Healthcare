// src/features/reports/utils/reportsData.js
//
// Final sprint. Every function here is a pure, read-only aggregation
// over the existing stores (Patients, Doctors, Appointments,
// Prescriptions) — nothing here writes to any store, and none of
// those modules were modified to build this. Revenue is a UI-only
// mock (there's no billing module) built from a deterministic
// formula so the chart is stable across renders, not random noise.

import { getPatients } from "../../patients/data/patientsStore";
import { getDoctors } from "../../doctors/data/doctorsStore";
import { getAppointments } from "../../appointments/data/appointmentsStore";
import { getPrescriptions } from "../../prescriptions/data/prescriptionsStore";

export function getHospitalOverview() {
  const patients = getPatients();
  const doctors = getDoctors();
  const appointments = getAppointments();
  const prescriptions = getPrescriptions();

  return {
    totalPatients: patients.length,
    activePatients: patients.filter((p) => p.status === "active").length,
    totalDoctors: doctors.length,
    availableDoctors: doctors.filter((d) => d.availability === "available").length,
    totalAppointments: appointments.length,
    completedAppointments: appointments.filter((a) => a.status === "completed").length,
    totalPrescriptions: prescriptions.length,
    departments: new Set(doctors.map((d) => d.department)).size,
  };
}

export function getPatientStatistics() {
  const patients = getPatients();

  const genderCounts = patients.reduce((acc, p) => {
    acc[p.gender] = (acc[p.gender] || 0) + 1;
    return acc;
  }, {});
  const genderDistribution = Object.entries(genderCounts).map(([name, value]) => ({ name, value }));

  const ageBands = [
    { label: "0–18", min: 0, max: 18 },
    { label: "19–35", min: 19, max: 35 },
    { label: "36–50", min: 36, max: 50 },
    { label: "51–65", min: 51, max: 65 },
    { label: "66+", min: 66, max: 200 },
  ];
  const ageDistribution = ageBands.map((band) => ({
    band: band.label,
    patients: patients.filter((p) => p.age >= band.min && p.age <= band.max).length,
  }));

  const statusCounts = patients.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const statusDistribution = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  return { total: patients.length, genderDistribution, ageDistribution, statusDistribution };
}

export function getDoctorPerformanceReport() {
  const doctors = getDoctors();
  return [...doctors]
    .filter((d) => d.performance)
    .sort((a, b) => b.performance.totalConsultations - a.performance.totalConsultations)
    .map((d) => ({
      id: d.id,
      name: d.name,
      department: d.department,
      consultations: d.performance.totalConsultations,
      rating: d.performance.rating,
      satisfaction: d.performance.patientSatisfaction,
      avgConsultationTime: d.performance.avgConsultationTime,
      availability: d.availability,
    }));
}

export function getAppointmentAnalytics() {
  const appointments = getAppointments();

  const statusCounts = appointments.reduce((acc, a) => {
    acc[a.status] = (acc[a.status] || 0) + 1;
    return acc;
  }, {});
  const statusBreakdown = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  const typeCounts = appointments.reduce((acc, a) => {
    acc[a.type] = (acc[a.type] || 0) + 1;
    return acc;
  }, {});
  const typeBreakdown = Object.entries(typeCounts).map(([name, value]) => ({ name, value }));

  // Last 7 days, including today, appointment volume by day.
  const days = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    return date.toISOString().slice(0, 10);
  });
  const dailyVolume = days.map((date) => ({
    day: new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { weekday: "short" }),
    appointments: appointments.filter((a) => a.date === date).length,
  }));

  return { total: appointments.length, statusBreakdown, typeBreakdown, dailyVolume };
}

/** UI-only mock revenue trend — no billing module exists yet. Deterministic (not random) so it's stable across renders/exports. */
export function getRevenueReport() {
  const patients = getPatients().length;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const weights = [0.62, 0.68, 0.71, 0.8, 0.86, 0.93, 1, 1.08];
  const monthly = months.map((month, index) => ({
    month,
    revenue: Math.round(patients * weights[index] * 850),
  }));
  const total = monthly.reduce((sum, m) => sum + m.revenue, 0);
  const byDepartment = getDepartmentStatistics().map((dept) => ({
    department: dept.department,
    revenue: Math.round(dept.patients * 3200 + dept.doctors * 1800),
  }));

  return { monthly, total, byDepartment };
}

export function getDepartmentStatistics() {
  const doctors = getDoctors();
  const patients = getPatients();
  const departments = [...new Set(doctors.map((d) => d.department))];

  return departments
    .map((department) => ({
      department,
      doctors: doctors.filter((d) => d.department === department).length,
      patients: patients.filter((p) => p.department === department).length,
    }))
    .sort((a, b) => b.patients - a.patients);
}

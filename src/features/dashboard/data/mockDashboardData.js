// src/features/dashboard/data/mockDashboardData.js
//
// Pre-deployment cleanup: all demo/sample dashboard figures have been
// removed. `kpiStats`, `recentAppointments`, and `upcomingSchedule`
// were already unused as of Sprint 5 (StatsGrid, RecentAppointmentsTable,
// and UpcomingSchedule read live data from ../utils/dashboardStats.js
// instead) and are kept here only as an empty-shaped reference for a
// future real API. `appointmentTrends`, `patientDistribution`, and
// `activityTimeline` are still rendered directly by
// AppointmentTrendsChart.jsx / PatientDistributionChart.jsx /
// ActivityTimeline.jsx — emptied here so a freshly-cleaned system
// doesn't display fictional names or counts; each chart/list renders
// its normal empty state (or an empty chart) with no data supplied.
//
// Stand-in for what will become several Spring Boot endpoints:
//   GET /api/dashboard/kpis
//   GET /api/dashboard/appointment-trends
//   GET /api/dashboard/patient-distribution
//   GET /api/appointments/recent
//   GET /api/appointments/today
//   GET /api/activity/recent

export const kpiStats = [];

export const appointmentTrends = [];

export const patientDistribution = [];

// status: "confirmed" | "in-progress" | "pending" | "completed" | "cancelled"
export const recentAppointments = [];

export const upcomingSchedule = [];

// tone: "pine" (success/positive) | "amber" (caution) | "coral" (critical/cancelled) | "ink" (neutral/info)
export const activityTimeline = [];

// src/features/reports/ReportsPage.jsx
//
// Route: "/reports" (see src/App.jsx). Final sprint. Every number on
// this page is derived from the existing Patients/Doctors/
// Appointments/Prescriptions stores via ../utils/reportsData.js —
// nothing here writes to any store, and none of those modules were
// touched to build this.

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  Users,
  Stethoscope,
  CalendarClock,
  IndianRupee,
  Building2,
} from "lucide-react";
import Card from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import { SkeletonStatCards, SkeletonCard } from "../../components/ui/Skeleton";
import { getDoctors } from "../doctors/data/doctorsStore";
import {
  getHospitalOverview,
  getPatientStatistics,
  getDoctorPerformanceReport,
  getAppointmentAnalytics,
  getRevenueReport,
  getDepartmentStatistics,
} from "./utils/reportsData";
import OverviewSection from "./components/OverviewSection";
import PatientStatisticsSection from "./components/PatientStatisticsSection";
import DoctorPerformanceSection from "./components/DoctorPerformanceSection";
import AppointmentAnalyticsSection from "./components/AppointmentAnalyticsSection";
import RevenueSection from "./components/RevenueSection";
import DepartmentStatisticsSection from "./components/DepartmentStatisticsSection";
import ExportReportButton from "./components/ExportReportButton";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "patients", label: "Patient Statistics", icon: Users },
  { id: "doctors", label: "Doctor Performance", icon: Stethoscope },
  { id: "appointments", label: "Appointment Analytics", icon: CalendarClock },
  { id: "revenue", label: "Revenue", icon: IndianRupee },
  { id: "departments", label: "Departments", icon: Building2 },
];

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [department, setDepartment] = useState("");
  const [loading, setLoading] = useState(true);

  // A brief, honest loading state — the aggregation below runs
  // synchronously against localStorage, but a page this data-dense
  // benefits from a skeleton rather than a jarring instant render.
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  const overview = useMemo(() => getHospitalOverview(), []);
  const patientStats = useMemo(() => getPatientStatistics(), []);
  const doctorPerformance = useMemo(() => getDoctorPerformanceReport(), []);
  const appointmentAnalytics = useMemo(() => getAppointmentAnalytics(), []);
  const revenue = useMemo(() => getRevenueReport(), []);
  const departmentStats = useMemo(() => getDepartmentStatistics(), []);
  const departmentOptions = useMemo(() => [...new Set(getDoctors().map((d) => d.department))], []);

  const filteredDoctors = department
    ? doctorPerformance.filter((d) => d.department === department)
    : doctorPerformance;
  const filteredDepartments = department
    ? departmentStats.filter((d) => d.department === department)
    : departmentStats;

  const reportData = { overview, patientStats, doctorPerformance, appointmentStats: appointmentAnalytics, revenue, departments: departmentStats };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">Analytics &amp; Reports</h1>
          <p className="mt-1 text-sm text-ink-400 dark:text-ink-300">
            Hospital-wide insights across patients, doctors, appointments, and revenue.
          </p>
        </div>
        <ExportReportButton reportData={reportData} />
      </div>

      <Card>
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <div className="flex flex-wrap gap-1.5 flex-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                aria-pressed={activeTab === id}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  activeTab === id
                    ? "bg-pine-500 text-white shadow-card"
                    : "text-ink-600 hover:bg-ink-50"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          {(activeTab === "doctors" || activeTab === "departments") && (
            <div className="w-full lg:w-56 shrink-0">
              <Select
                placeholder="All departments"
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                aria-label="Filter by department"
              >
                {departmentOptions.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </Select>
            </div>
          )}
        </div>
      </Card>

      {loading ? (
        <div className="space-y-5">
          <SkeletonStatCards count={4} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <SkeletonCard rows={5} />
            <SkeletonCard rows={5} />
          </div>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {activeTab === "overview" && (
              <div className="space-y-5">
                <OverviewSection overview={overview} />
                <RevenueSection revenue={revenue} />
              </div>
            )}
            {activeTab === "patients" && <PatientStatisticsSection stats={patientStats} />}
            {activeTab === "doctors" && <DoctorPerformanceSection doctors={filteredDoctors} />}
            {activeTab === "appointments" && <AppointmentAnalyticsSection analytics={appointmentAnalytics} />}
            {activeTab === "revenue" && <RevenueSection revenue={revenue} />}
            {activeTab === "departments" && <DepartmentStatisticsSection departments={filteredDepartments} />}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

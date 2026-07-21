// src/features/dashboard/DashboardPage.jsx
//
// Route: "/" (see src/App.jsx). Composes every dashboard sub-component;
// contains no layout chrome of its own since AppShell already provides
// the sidebar/topbar/page-transition wrapper.

import { useAuthContext } from "../../hooks/AuthContext";
import WelcomeSection from "./components/WelcomeSection";
import StatsGrid from "./components/StatsGrid";
import AppointmentTrendsChart from "./components/AppointmentTrendsChart";
import PatientDistributionChart from "./components/PatientDistributionChart";
import MonthlyRegistrationsChart from "./components/MonthlyRegistrationsChart";
import DoctorPerformanceChart from "./components/DoctorPerformanceChart";
import RecentAppointmentsTable from "./components/RecentAppointmentsTable";
import UpcomingSchedule from "./components/UpcomingSchedule";
import ActivityTimeline from "./components/ActivityTimeline";

export default function DashboardPage() {
  const { user } = useAuthContext();

  return (
    <div className="space-y-6">
      <WelcomeSection userName={user?.name} />

      <StatsGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <AppointmentTrendsChart />
        </div>
        <div>
          <PatientDistributionChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <MonthlyRegistrationsChart />
        <DoctorPerformanceChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <div className="lg:col-span-2">
          <RecentAppointmentsTable />
        </div>
        <div className="space-y-5">
          <UpcomingSchedule />
          <ActivityTimeline />
        </div>
      </div>
    </div>
  );
}

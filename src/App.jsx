import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider, useAuthContext } from "./hooks/AuthContext";
import { ThemeProvider, useThemeContext } from "./hooks/ThemeContext";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./routes/ProtectedRoute";
import AppShell from "./components/layout/AppShell";
import LoginPage from "./features/auth/LoginPage";
import DashboardPage from "./features/dashboard/DashboardPage";
import PatientsListPage from "./features/patients/PatientsListPage";
import PatientDetailsPage from "./features/patients/PatientDetailsPage";
import AddPatientPage from "./features/patients/AddPatientPage";
import EditPatientPage from "./features/patients/EditPatientPage";
import EMRPage from "./features/patients/EMRPage";
import DoctorsListPage from "./features/doctors/DoctorsListPage";
import DoctorProfilePage from "./features/doctors/DoctorProfilePage";
import AddDoctorPage from "./features/doctors/AddDoctorPage";
import EditDoctorPage from "./features/doctors/EditDoctorPage";
import AppointmentsListPage from "./features/appointments/AppointmentsListPage";
import RecordsListPage from "./features/records/RecordsListPage";
import PrescriptionsListPage from "./features/prescriptions/PrescriptionsListPage";
import AddPrescriptionPage from "./features/prescriptions/AddPrescriptionPage";
import EditPrescriptionPage from "./features/prescriptions/EditPrescriptionPage";
import PrescriptionDetailsPage from "./features/prescriptions/PrescriptionDetailsPage";
import ProfilePage from "./features/profile/ProfilePage";
import ReportsPage from "./features/reports/ReportsPage";
import SettingsPage from "./features/settings/SettingsPage";
import NotFoundPage from "./features/errors/NotFoundPage";

function AuthedShell() {
  const { user, logout } = useAuthContext();
  return <AppShell user={user} onLogout={logout} />;
}

function ThemedToastContainer() {
  const { isDark } = useThemeContext();
  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar
      newestOnTop
      closeOnClick
      theme={isDark ? "dark" : "light"}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ErrorBoundary>
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route
                element={
                  <ProtectedRoute>
                    <AuthedShell />
                  </ProtectedRoute>
                }
              >
                <Route path="/" element={<DashboardPage />} />

                <Route path="/appointments" element={<AppointmentsListPage />} />

                <Route path="/patients" element={<PatientsListPage />} />
                <Route path="/patients/new" element={<AddPatientPage />} />
                <Route path="/patients/:id" element={<PatientDetailsPage />} />
                <Route path="/patients/:id/edit" element={<EditPatientPage />} />
                <Route path="/patients/:id/records" element={<EMRPage />} />

                <Route path="/doctors" element={<DoctorsListPage />} />
                <Route path="/doctors/new" element={<AddDoctorPage />} />
                <Route path="/doctors/:id" element={<DoctorProfilePage />} />
                <Route path="/doctors/:id/edit" element={<EditDoctorPage />} />

                <Route path="/records" element={<RecordsListPage />} />

                <Route path="/prescriptions" element={<PrescriptionsListPage />} />
                <Route path="/prescriptions/new" element={<AddPrescriptionPage />} />
                <Route path="/prescriptions/:id" element={<PrescriptionDetailsPage />} />
                <Route path="/prescriptions/:id/edit" element={<EditPrescriptionPage />} />

                <Route path="/reports" element={<ReportsPage />} />

                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ErrorBoundary>
        </BrowserRouter>

        <ThemedToastContainer />
      </AuthProvider>
    </ThemeProvider>
  );
}

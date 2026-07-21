# MedTrack — Project Memory

_Last updated: User Management feature (post Sprint 6 data cleanup)_

## Overview
MedTrack is a premium healthcare SaaS frontend. React (Vite) + Tailwind CSS + React Router DOM + Lucide React + Recharts + Framer Motion + React Toastify + jsPDF (prescription + report export). Data is mocked/seeded and persisted client-side via LocalStorage — no backend yet. Sprint 6 was the final planned feature sprint; **all sample/demo records have since been removed** (see "Pre-Deployment Data Cleanup" below) so the app now boots into a genuinely empty state, ready for a real clinic's data or a QA/demo walkthrough that starts from zero.

## Sprint Status

### Sprint 1 — Complete
Project init, Tailwind setup, enterprise folder structure, routing, auth, reusable UI components, AppShell, Sidebar, Topbar, Login Page, design system.

### Sprint 2 — Complete
Premium Dashboard: KPI cards, charts (Appointment Trends, Patient Distribution), Recent Appointments table, Activity Timeline, Upcoming Schedule, mock data, fully responsive.

### Sprint 3 — Complete
**Patients Module** — full CRUD experience:
- Patients List (`/patients`) — search, advanced filters (status/gender/age), sort, export (UI-only), add patient, premium responsive table, pagination, delete confirmation.
- Patient Details (`/patients/:id`) — profile header + 9 sectioned cards: Personal Info, Contact Info, Medical History, Allergies, Current Medications, Emergency Contact, Insurance Details, Upcoming Appointment, Assigned Doctor.
- Add Patient (`/patients/new`) — multi-section form with validation.
- Edit Patient (`/patients/:id/edit`) — reuses the same form, pre-filled.
- Data persists to `localStorage` under key `medtrack_patients`, seeded from 16 mock patient records on first load.

### Sprint 4 — Complete
**Doctors Module** — full CRUD experience, mirroring the Patients module's structure:
- Doctors List (`/doctors`) — search, advanced filters (department/specialization/availability/experience), sort, export (UI-only), add doctor, **grid view (Doctor Cards) and table view** with a toggle, pagination, delete confirmation.
- Doctor Card (grid view) — avatar, name, department, specialization, experience, availability (`StatusBadge`), live assigned-patient count, consultation hours, View/Edit/Delete actions.
- Doctor Profile (`/doctors/:id`) — profile header + sectioned cards: Personal Info, Qualifications, Experience, Weekly Schedule, Assigned Patients (live from Patients data), Contact Details, Performance Summary (UI-only, built on the shared `StatCard`).
- Add Doctor (`/doctors/new`) — multi-section form (personal, professional incl. dynamic qualifications tags, contact, weekly schedule editor) with validation.
- Edit Doctor (`/doctors/:id/edit`) — reuses the same form, pre-filled.
- Data persists to `localStorage` under key `medtrack_doctors`, seeded from 16 mock doctor records on first load. The first 6 seed doctors intentionally share names/departments with the `assignedDoctor` values in the Patients seed data, so **Assigned Patients on a Doctor Profile is a live, read-only lookup into the Patients store** — not a fabricated number.

### Sprint 5 — Complete
Four new modules plus dashboard/UX upgrades, built on top of Sprints 1–4 without modifying the Patients/Doctors CRUD internals.

**Appointments module** (`src/features/appointments/`) — Route: `/appointments` (replaced the ComingSoon placeholder):
- Book/Edit/Reschedule via a shared `AppointmentForm` rendered inside the new `components/ui/Modal.jsx` (appointments are a quick, frequent action, so this deliberately diverges from Patients/Doctors' full-page Add/Edit — same validation/Card/Select conventions, different container).
- Cancel (sets status → `cancelled`, kept for history) and Delete (removes entirely) both confirm via the existing `ConfirmDialog`.
- **Double-booking prevention**: `appointmentsStore.isSlotTaken()` + `validateAppointmentForm()` block saving a doctor into an already-occupied non-cancelled slot; `AppointmentForm` also grays out taken slots in the time-of-day `<Select>` live as doctor/date change.
- Search, status/doctor/date filters, sort, pagination — same toolbar/table/pagination three-file pattern as Patients/Doctors.
- `data/mockAppointments.js` is a **generator** (`generateMockAppointments()`), not a static array — dates are computed relative to "today" at first seed so the Dashboard's Today's Appointments stat and the date filter always have believable data whenever the app is first opened.
- Data model: `{ id, patientId, patientName, doctorId, doctorName, department, date, time, type, status, reason, notes, createdAt }`. `status`: `"pending" | "confirmed" | "completed" | "cancelled"`.
- Persists to `localStorage` under `medtrack_appointments`.

**Electronic Medical Records (EMR)** — new, but deliberately *not* bolted onto the Patients module's core record shape:
- `src/features/patients/data/emrStore.js` — a **separate** localStorage store (`medtrack_emr`), keyed by patient id, holding `heightCm`, `weightKg`, `doctorNotes[]`, `visitHistory[]`. First read for a patient seeds a believable record derived from their existing `medicalHistory`/`lastVisit` (Sprint 3 data), so `patientsStore.js` and `mockPatients.js` were never touched.
- `src/features/patients/EMRPage.jsx` — Route: `/patients/:id/records`. Composes `components/emr/VitalsCard.jsx` (height/weight/BMI/blood group, inline-editable), `DoctorNotesCard.jsx` (add/view chronological notes), `VisitTimelineCard.jsx` (motion-staggered timeline, styled like the dashboard's ActivityTimeline), plus inline Medical History / Allergies / Current Medications sections reusing the patient's existing fields.
- `src/features/records/RecordsListPage.jsx` — Route: `/records`. Replaces the ComingSoon placeholder the Sidebar's "Records" item already pointed to; a searchable patient directory that opens into each patient's EMR.
- `PatientProfileHeader` gained an **optional** `onViewRecords` prop (backward-compatible) so `/patients/:id` links straight to the EMR.

**Prescriptions module** (`src/features/prescriptions/`) — Routes: `/prescriptions`, `/prescriptions/new` (accepts `?patientId=` for deep-linking from the EMR page's "New Prescription" button), `/prescriptions/:id`, `/prescriptions/:id/edit`:
- Full-page Add/Edit (mirrors Patients/Doctors' pattern, unlike Appointments' modal) with **dynamic medicine rows** — add/remove medicines, each with name/dosage/frequency/duration.
- `utils/generatePrescriptionPdf.js` — client-side PDF export via `jsPDF` (dynamically imported so it's only bundled when a download is requested). Added `jspdf` to `package.json`; run `npm install` after pulling this sprint.
- Persists to `localStorage` under `medtrack_prescriptions`, seeded from `data/mockPrescriptions.js` (static, references real Patient/Doctor ids).

**Dashboard upgrades** (`src/features/dashboard/`):
- `StatsGrid` now sources **live** figures from `utils/dashboardStats.js` (Today's Patients, Today's Appointments, Active Doctors) instead of the Sprint 2 static `kpiStats` mock; Revenue stays an estimate (`estimateRevenue()`) since there's no billing module — it scales with today's confirmed/completed appointment count so it isn't a frozen number.
- `RecentAppointmentsTable` and `UpcomingSchedule` now read from the real Appointments store instead of Sprint 2's static mock arrays.
- Two new charts: `DoctorPerformanceChart.jsx` (bar, sourced from each doctor's existing mock `performance.totalConsultations`) and `MonthlyRegistrationsChart.jsx` (bar, mock monthly series scaled to the live patient count — there's no dated registration history in the seed data to chart for real).
- `mockDashboardData.js` still exports `appointmentTrends`/`patientDistribution`/`activityTimeline` (used as-is by `AppointmentTrendsChart`/`PatientDistributionChart`/`ActivityTimeline`) — only the KPI/recent-appointments/schedule pieces moved to live data.
- `WelcomeSection`'s quick-action buttons now `navigate()` to their modules instead of being inert.

**Global search** — `src/lib/globalSearch.js` (`runGlobalSearch(term)`, read-only across Patients/Doctors/Appointments/Prescriptions) + `src/components/layout/GlobalSearch.jsx` (dropdown UI). Replaced the placeholder `<input>` that used to sit directly in `Topbar.jsx`.

**Profile page + role-based nav**:
- `src/features/profile/ProfilePage.jsx` — Route: `/profile`. Update name/email, upload an avatar (stored as a base64 data URL — no file backend), change password (mock, validates against `useAuth`'s directory).
- `useAuth.js` gained `updateProfile(patch)` and `changePassword({ currentPassword, newPassword })`, following the same localStorage-session shape as `login()`/`logout()`.
- `Avatar.jsx` gained an **optional** `src` prop (backward-compatible: falls back to initials when omitted) so an uploaded photo can render in the Topbar/Sidebar contexts that already use `Avatar`.
- `Sidebar.jsx` items now carry an optional `roles` allowlist (`filterNavByRole`); Doctors management is hidden from the `"Doctor"` role, Prescriptions is hidden from `"Front Desk"`. Dashboard/Appointments/Patients/Records stay universal.
- `Topbar.jsx`'s user block is now a dropdown (My Profile / Log Out) instead of a static label; `AppShell`/`App.jsx` now actually pass `onLogout` down to it (previously accepted but unused).

**New shared UI primitives** (`components/ui/`, additive — nothing existing was removed): `Modal.jsx` (generic dialog shell, mirrors `ConfirmDialog`'s overlay/motion pattern, used by Appointments' booking flow), `Skeleton.jsx` (`Skeleton`, `SkeletonTableRow`, `SkeletonTable`, `SkeletonStatCards`, `SkeletonCard`), `EmptyState.jsx` (used by Appointments/Prescriptions/Records; Patients/Doctors' inline empty-state markup from Sprint 3/4 was left as-is), `Textarea.jsx` (mirrors `Input`'s label/error/hint API; used for doctor's notes, prescription remarks, appointment reason/notes).

## Patients Module — Architecture
```
src/features/patients/
├── PatientsListPage.jsx        Route: /patients
├── PatientDetailsPage.jsx      Route: /patients/:id
├── AddPatientPage.jsx          Route: /patients/new
├── EditPatientPage.jsx         Route: /patients/:id/edit
├── components/
│   ├── PatientsToolbar.jsx     Search + collapsible advanced filters
│   ├── PatientsTable.jsx       Premium responsive table + actions
│   ├── PatientsPagination.jsx  Client-side pagination footer
│   ├── PatientProfileHeader.jsx  Details page banner (avatar/status/actions)
│   ├── InfoRow.jsx             Reusable label/value row for detail cards
│   ├── PatientForm.jsx         Shared Add/Edit form controller
│   └── form/
│       ├── PersonalInfoFields.jsx
│       ├── ContactInfoFields.jsx
│       ├── MedicalInfoFields.jsx      (status, doctor, allergies, history, meds — dynamic lists)
│       └── EmergencyInsuranceFields.jsx
├── data/
│   ├── mockPatients.js          16 seed patient records, full clinical profiles
│   └── patientsStore.js         localStorage CRUD (get/add/update/delete/generateId)
└── utils/
    └── patientHelpers.js        STATUS_CONFIG, option lists, filter/sort pipeline,
                                  validatePatientForm, calcAge, formatDate, DOCTORS list
```

## Doctors Module — Architecture
```
src/features/doctors/
├── DoctorsListPage.jsx          Route: /doctors  (grid/table view toggle)
├── DoctorProfilePage.jsx        Route: /doctors/:id
├── AddDoctorPage.jsx            Route: /doctors/new
├── EditDoctorPage.jsx           Route: /doctors/:id/edit
├── components/
│   ├── DoctorsToolbar.jsx       Search + collapsible advanced filters
│   ├── DoctorsGrid.jsx          Grid view wrapper (Doctor Cards) + pagination
│   ├── DoctorCard.jsx           Grid card: avatar, dept, specialization, experience,
│   │                            availability, live patient count, consultation hours
│   ├── DoctorsTable.jsx         Table view + pagination
│   ├── DoctorsPagination.jsx    Client-side pagination footer (grid + table)
│   ├── DoctorProfileHeader.jsx  Profile page banner (avatar/status/actions)
│   ├── InfoRow.jsx              Reusable label/value row (local copy of Patients' InfoRow)
│   ├── WeeklyScheduleTable.jsx  Read-only 7-day schedule display
│   ├── AssignedPatientsList.jsx Live list of patients assigned to this doctor
│   ├── PerformanceSummary.jsx   UI-only KPI grid, built on shared StatCard
│   ├── DoctorForm.jsx           Shared Add/Edit form controller
│   └── form/
│       ├── PersonalInfoFields.jsx
│       ├── ProfessionalInfoFields.jsx  (dept, specialization, experience, availability,
│       │                                 consultation hours, hospital/bio, qualifications tags)
│       ├── ContactInfoFields.jsx
│       └── ScheduleFields.jsx          (editable 7-day weekly schedule)
├── data/
│   ├── mockDoctors.js           16 seed doctor records, full professional profiles
│   └── doctorsStore.js          localStorage CRUD (get/add/update/delete/generateId)
└── utils/
    ├── doctorHelpers.js         AVAILABILITY_CONFIG, DEPARTMENTS, option lists,
    │                            filter/sort pipeline, validateDoctorForm, calcAge,
    │                            formatDate, formatTime12h/formatConsultationHours,
    │                            WEEK_DAYS/defaultWeeklySchedule
    └── doctorPatientLinks.js    Read-only lookup into the Patients store
                                 (getAssignedPatients / getAssignedPatientCount)
```

## Patient Data Model
```js
{
  id, name, gender, dob, age, bloodGroup, maritalStatus, occupation,
  status,            // "active" | "critical" | "recovering" | "discharged"
  assignedDoctor, department, lastVisit,
  phone, email, address, city, state, pincode,
  medicalHistory: [{ condition, diagnosedOn, notes }],
  allergies: [string],
  medications: [{ name, dosage, frequency }],
  emergencyContact: { name, relation, phone },
  insurance: { provider, policyNumber, validTill, coverage },
  upcomingAppointment: { date, time, type, department, doctor } | null,
}
```

## Doctor Data Model
```js
{
  id, name, gender, dob, department, specialization,
  qualifications: [string],
  experienceYears: number,
  availability,      // "available" | "busy" | "on-leave"
  consultationHours: { start, end },   // 24h "HH:mm"
  hospitalBranch, bio,
  phone, email, address, city, state, pincode,
  joinedOn,
  weeklySchedule: [{ day, start, end, available }],  // 7 entries, Monday–Sunday
  performance: { rating, totalConsultations, avgConsultationTime, patientSatisfaction }, // UI-only mock
}
```

## Seed Data (post-cleanup)
As of the pre-deployment data cleanup, every mock/demo record has been removed — `mockPatients.js`, `mockDoctors.js`, `mockPrescriptions.js`, and `mockAppointments.js`'s generator all export/return empty arrays. There are no more "known mock doctors" or sample patients to reference; the app now starts from zero and is populated entirely through its own Add flows. See "Pre-Deployment Data Cleanup" below for the full list of what changed and why.

## Conventions to Maintain Going Forward
- Every list/table page follows the dashboard's `Card padded={false}` + `<table>` pattern with `overflow-x-auto scrollbar-thin`.
- Status/state always rendered via `StatusBadge`, never ad-hoc colored spans.
- Destructive actions always confirm via `ConfirmDialog` before executing.
- Forms are sectioned into `Card` blocks with `CardHeader`, using `Input`/`Select` with built-in label/error/hint — never raw `<input>`/`<select>`.
- Feature-local data lives in `src/features/<feature>/data/`, feature-local logic in `src/features/<feature>/utils/`.
- Mock data always seeds into `localStorage`; store modules expose plain functions (get/add/update/delete), no context/global state needed since routes remount on navigation.
- Each feature module keeps its own small display atoms (e.g. `InfoRow`) as local copies rather than importing across features, EXCEPT for deliberate, read-only, one-directional data lookups (e.g. Doctors reading Patients' store to show real assigned-patient data, or Reports reading all four stores) — those are fine and should be called out in a comment where they happen.
- KPI/metric displays reuse the shared `StatCard` from `components/ui/` rather than inventing a new stat-card pattern per module.
- New pages (Reports, Settings) use `dark:` Tailwind classes directly wherever their content sits outside a `Card`; content inside `Card` stays on the fixed light surface (see the Dark Mode note below) so nothing new introduces the light-text-on-dark-card bug.

### Sprint 6 — Complete (Final Frontend Sprint)
Explicitly did **not** touch Authentication, Dashboard, Patients, Doctors, Appointments, Prescriptions, Medical Records, or Profile — every file below is either brand new or a small, additive change to a shared `components/ui/`, `components/layout/`, or top-level (`App.jsx`, `tailwind.config.js`, `index.css`) file.

**Analytics & Reports** (`src/features/reports/`) — Route: `/reports` (Administrator/Doctor only in the Sidebar; the route itself isn't role-locked, matching how every other route in the app works). Tabbed page (Overview / Patient Statistics / Doctor Performance / Appointment Analytics / Revenue / Departments), all data from `utils/reportsData.js` — pure, read-only aggregation functions over the Patients/Doctors/Appointments/Prescriptions stores, nothing written back:
- **Hospital Overview** — `OverviewSection.jsx`, four `StatCard`s (total/active patients, total/available doctors, appointments, prescriptions).
- **Patient Statistics** — `PatientStatisticsSection.jsx`: gender donut, age-band bar chart, status breakdown (reuses Patients' own `STATUS_CONFIG`).
- **Doctor Performance** — `DoctorPerformanceSection.jsx`: consultations bar chart + full ranked table, sourced from each doctor's existing mock `performance` field (same field the Dashboard's `DoctorPerformanceChart` already used) — filterable by department.
- **Appointment Analytics** — `AppointmentAnalyticsSection.jsx`: status donut, appointment-type bar, last-7-days volume area chart.
- **Revenue Charts (UI)** — `RevenueSection.jsx`: explicitly a mock/estimate (there's no billing module) — deterministic, not random, so numbers are stable across renders and match what's in the exported PDF.
- **Department Statistics** — `DepartmentStatisticsSection.jsx`: grouped bar, doctors vs. patients per department.
- **Export Report (UI)** — `ExportReportButton.jsx` + `utils/generateReportPdf.js`: a genuinely-working client-side PDF (not just a UI stub), reusing the `jsPDF` dependency added in Sprint 5 for prescriptions.
- A department `<Select>` filter (Doctor Performance / Departments tabs) and a brief `Skeleton`-driven loading state on first render.

**Settings** (`src/features/settings/`) — Route: `/settings` (replaces the Sprint 1 `ComingSoon` placeholder; `ComingSoon.jsx` itself is now unused but left in place rather than deleted). Left-nav tabbed page, same pattern as Reports:
- **Hospital Profile** — `HospitalProfileSection.jsx`: name, tagline, contact, logo upload (base64, same pattern as the Profile page's avatar upload), address, hours. Persists via the new `data/settingsStore.js` (`medtrack_hospital_profile` key).
- **User Profile** — `UserProfileSection.jsx`: deliberately does **not** duplicate the existing `/profile` form — it's a read-only summary card with an "Open My Profile" link, so there's exactly one place account details are edited.
- **Theme Settings** — `ThemeSettingsSection.jsx`: full `ThemeToggle` (Light/Dark/System).
- **Notification Settings** — `NotificationSettingsSection.jsx`: grouped `ToggleSwitch` list (Email/SMS/In-App), persisted via `settingsStore.js` (`medtrack_notification_prefs`).
- **Security Settings** — `SecuritySettingsSection.jsx`: 2FA toggle, login alerts, session timeout `<Select>` (`medtrack_security_prefs`), a mock active-sessions card, and "Log Out of All Devices" gated behind the existing `ConfirmDialog` (calls the real `useAuth().logout()`).

**Dark Mode** (`src/hooks/ThemeContext.jsx` + `src/components/ui/ThemeToggle.jsx`) — Light/Dark/System, persisted to `localStorage` (`medtrack_theme`), applies/removes a `dark` class on `<html>` (Tailwind `darkMode: "class"`, see `tailwind.config.js`). **Deliberate scope, documented in `ThemeContext.jsx`'s file comment:** dark mode is fully implemented for the app shell (`Sidebar` — already permanently dark by brand design — `Topbar`, `GlobalSearch`, the page canvas background) and natively throughout the brand-new Reports/Settings modules, but `Card` (and therefore every content surface across the pre-existing modules) intentionally stays on its original light "paper" background rather than being partially re-themed. Those modules hardcode `text-ink-900`/etc. directly in JSX that's off-limits this sprint — a card that went dark without its text following would just be illegible, so "dark chrome, light content cards" is the honest, working design here, not a shortcut. A quick toggle lives in `Topbar` (desktop only, `hidden sm:inline-flex`); the full control is in Settings → Theme.

**Final polish, scoped to what's actually new/shared:**
- **404 page** — `src/features/errors/NotFoundPage.jsx`, standalone (not inside `AppShell`), wildcard `<Route path="*">` in `App.jsx`. Offers "Go Back" and "Go to Dashboard"/"Go to Login" depending on auth state.
- **Error Boundary** — `src/components/ErrorBoundary.jsx` (class component; React error boundaries have no hook form), wraps the whole `<Routes>` tree in `App.jsx` *and* is wrapped again around just `<Outlet/>` inside `AppShell.jsx`, so a crash on one routed page shows a friendly recovery screen without necessarily losing the sidebar/topbar chrome.
- **Improved Toasts** — `src/lib/toast.jsx` (`notify.success/error/warning/info`, consistent Lucide icons) for the new Reports/Settings code; existing `toast.success(...)` calls in untouched modules are left exactly as they were. `index.css` restyles `.Toastify__toast` globally (rounded corners, left accent border per type, design-system shadow) and `App.jsx`'s `<ToastContainer>` now reads `theme={isDark ? "dark" : "light"}` from `ThemeContext` — both apply to every toast in the app, old or new, without touching the call sites.
- **Mobile sidebar drawer** — closes a real gap noted as "Not Yet Built" since Sprint 1: `Sidebar.jsx` gained `mobileOpen`/`onCloseMobile` props (backward-compatible; desktop behavior unchanged) and now renders as a slide-over drawer under `md`; `Topbar`'s menu button and `AppShell`'s state wire it together.
- **Accessibility** — a "Skip to content" link (`AppShell.jsx`, styled in `index.css` as `.skip-link`), `role="switch"`/`role="radiogroup"` on the new toggle controls, `aria-current`/`aria-pressed` on the new tab bars, `aria-modal`/`role="dialog"` on the mobile drawer (mirrors `Modal`/`ConfirmDialog`'s existing pattern). `prefers-reduced-motion` handling in `index.css` was already in place from Sprint 1 and needed no changes.
- **Loading Skeletons / Empty States / Confirmation Dialogs** — all reused as-is (`Skeleton.jsx`, `EmptyState.jsx`, `ConfirmDialog.jsx` from earlier sprints); Reports' first render and one filtered-empty table are the two places they're demonstrated in this sprint's new code.
- **New shared UI primitive**: `ToggleSwitch.jsx` (`components/ui/`) — accessible on/off switch used by Notification and Security Settings.

## Design System Reference (unchanged, reused throughout)
- Colors: `ink` (neutral/text), `pine` (brand/primary), `coral` (danger/critical), `amber` (warning), `canvas` (page background). Palette values themselves were **not** changed for dark mode — see the Dark Mode note above for why (Sidebar/Modal/ConfirmDialog/chart tooltips all intentionally reuse `ink-900` as a fixed dark tone regardless of theme, so flipping the scale globally would have broken them).
- Fonts: `font-display` (Sora, headings), `font-body` (Inter, body).
- Core reusable components (`src/components/ui/`): `Button`, `Card` (+ `CardHeader`), `Input`, `Select`, `Textarea`, `Avatar` (optional `src` prop), `StatusBadge`, `StatCard`, `ConfirmDialog`, `Modal`, `Skeleton`/`EmptyState`, `ThemeToggle` (Sprint 6), `ToggleSwitch` (Sprint 6).
- Layout (`src/components/layout/`): `AppShell` (Sprint 6: mobile drawer wiring, skip link, error boundary), `Sidebar` (role-filtered; Sprint 6: mobile drawer variant), `Topbar` (functional search + profile dropdown; Sprint 6: theme toggle, dark chrome), `GlobalSearch` (Sprint 6: dark mode styling), `ComingSoon` (now unused, kept for reference).
- `StatusBadge` tones: `neutral` (ink/gray), `pine` (positive/active/available), `amber` (caution/busy), `coral` (critical/danger). `live` prop adds a pulsing dot for real-time states.

## Pre-Deployment Data Cleanup (post Sprint 6)
No UI, architecture, routing, components, or design system changed in this pass — every edit is to a data file (a `mock*.js` seed, a store's default export, or a small constants array embedded in a file). Nothing here touches how any page looks or behaves beyond the numbers/records it now starts with.

- **`mockPatients.js`, `mockDoctors.js`, `mockPrescriptions.js`** now each export an empty array. The stores that seed from them (`patientsStore.js`, `doctorsStore.js`, `prescriptionsStore.js`) were **not** changed — they already had a "read from localStorage, seed from the mock array if nothing's there yet" shape from earlier sprints, so an empty seed array is all it takes for `localStorage` to initialize as `[]` on first run.
- **`mockAppointments.js`**'s `generateMockAppointments()` (previously a generator that computed dates relative to "today") now just `return []`. `appointmentsStore.js` was not changed for the same reason as above.
- **`mockDashboardData.js`** — `kpiStats`/`recentAppointments`/`upcomingSchedule` were already dead exports as of Sprint 5 (the Dashboard reads live data instead); emptied anyway for cleanliness. `appointmentTrends`, `patientDistribution`, and `activityTimeline` **are** still rendered directly by `AppointmentTrendsChart.jsx`/`PatientDistributionChart.jsx`/`ActivityTimeline.jsx` and previously contained fictional patient/doctor names from the same demo universe as the deleted mock records — now empty, and confirmed safe (each chart/list renders its normal empty/zero state with no data, no crash; component files themselves were not touched).
- **`dashboardStats.js`** (a util, not a component) had two spots that would have kept showing non-zero numbers on a fully empty system: `estimateRevenue()` had a hardcoded `₹6.2L` floor added to the real, derived figure — removed, so Revenue now reads `₹0.0L` until real confirmed/completed appointments exist. `getMonthlyRegistrations()` had a `Math.max(1, ...)` floor that would show "1 patient" in every month even with zero real patients — removed, so it now correctly shows 0 across the board. (`reportsData.js`'s equivalent revenue/registration formulas already had no such floor and needed no change.)
- **`useAuth.js`**'s `MOCK_DIRECTORY` was trimmed from three demo accounts to one Administrator (`admin@medtrack.io` / `admin123`) — since superseded by the User Management feature below, which replaced the hardcoded array entirely with a real, addable user directory.
- **`LoginPage.jsx`**'s `DEMO_ACCOUNTS` quick-login list trimmed to match (just the one Administrator button) — this is the one place a "component" file was touched, and only its embedded data array, not its JSX/layout/styling; the surrounding `grid-cols-3` quick-login layout was left exactly as it was rather than being redesigned for a single button, per "do not modify the design system."
- Every module's own "no records yet" empty state (already built in earlier sprints — "No patients found", "No doctors found", "No appointments found", "No prescriptions found", the Records directory's empty search state) is what's now shown by default, with no code changes required to surface them.
- Dashboard KPIs, charts, and Reports figures already read live from the stores as of Sprint 5/6 — with the seeds now empty, every number on the Dashboard and in Reports genuinely reads 0 (or an empty chart) until a real patient, doctor, appointment, or prescription is added through the app's own Add/Edit flows, and updates automatically from that point on.

## User Management (new feature, post-cleanup)
The app previously shipped with a single hardcoded Administrator login and no way to add more users. This feature makes the user directory itself a real, manageable data module:

- **`src/features/settings/data/usersStore.js`** — new localStorage-backed store (`medtrack_users` key), same read/write shape as every other store. Seeds one Administrator (`admin@medtrack.io` / `admin123` / "Admin User") on first run — this is now the *only* place that default account is defined. Exposes `getUsers`, `getUserByEmail`, `verifyCredentials`, `addUser` (throws on duplicate email), `updateUser`, `updateUserByEmail`, `deleteUser` (throws if it would delete the last remaining Administrator), and the canonical `ROLES` list (`["Administrator", "Doctor", "Front Desk"]`).
- **`src/hooks/useAuth.js`** rewritten to use this store instead of the old hardcoded `MOCK_DIRECTORY` array: `login()` calls `verifyCredentials()`, `changePassword()` validates against and then writes back to the matching directory entry, and `updateProfile()` keeps the directory's name/email in sync whenever someone edits their own Profile page. No other file needed to change for this — every consumer of `useAuthContext()` sees the same shape as before.
- **Settings → User Management** (`src/features/settings/components/UserManagementSection.jsx`, new tab in `SettingsPage.jsx`) — list of every user with role badge and "added on" date; **Add User** and **Edit** open the same form in a `Modal` (name, email, password — optional on edit, "leave blank to keep current" — and role); **Delete** confirms via `ConfirmDialog`. A user created here can log in immediately; the delete button is disabled for your own currently-signed-in account (self-deletion isn't blocked at the store level beyond the last-Administrator guard, but the UI prevents the confusing case of deleting the session you're using right now).
- Not role-gated in the UI (consistent with how the rest of Settings and every route in the app already works — nothing is server-enforced yet since there's no backend); in a real deployment this tab and its store functions would sit behind a server-side Administrator check.

## Not Yet Built (do not assume these exist)
Real backend/API integration (every store, including the new `usersStore.js`, is still LocalStorage — passwords are plain text client-side, fine for a demo, not for production), a real billing/revenue module (Revenue on both the Dashboard and Reports is an explicit estimate/mock, and now correctly floors at ₹0 with no data), a real notifications backend (the bell icon in Topbar and the toggles in Settings → Notifications don't send anything), full per-page dark theming of the pre-Sprint-6 modules' content cards (see the Dark Mode design note — this is a deliberate scope boundary, not an oversight), a real 2FA flow (Settings → Security's toggle is a persisted preference, not a working TOTP setup), server-side role enforcement for User Management (currently client-only, same as every other route in the app), a "forgot password" flow (the link on the login screen is decorative, unchanged from earlier sprints), any seed/demo clinical data (removed by design).

## Next Up
Backend integration (Spring Boot + JWT replacing every LocalStorage store, starting with `useAuth.js`/`usersStore.js` — that's also where real password hashing and server-side role checks would land) is the natural next phase now that the frontend is feature-complete, starts from a clean slate, and can manage its own users. If the product grows further on the frontend side, extending dark mode into the older modules' content cards is the next design-system item.


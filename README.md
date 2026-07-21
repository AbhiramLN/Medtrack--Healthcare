# MedTrack — Hospital Management System

MedTrack is a hospital operations frontend covering the full clinical workflow: authentication, a live dashboard, patient and doctor management, appointment scheduling, electronic medical records, prescriptions with PDF export, hospital-wide analytics & reports, and a full settings suite — with light/dark theming, role-based navigation, and a polished, accessible UI throughout.

This is a **frontend-only** build. All data is mocked and persisted to the browser's `localStorage` — there is no backend yet. See `PROJECT_MEMORY.md` for the full sprint-by-sprint history and architectural notes.

## Features

- **Authentication** — mock login against a local user directory, session persisted to `localStorage`.
- **Dashboard** — live KPIs (today's patients/appointments, active doctors, estimated revenue), appointment trend and patient distribution charts, doctor performance and monthly registration charts, recent appointments, today's schedule, activity timeline.
- **Patients** — full CRUD, search/filter/sort, pagination.
- **Doctors** — full CRUD, scheduling, assigned patients.
- **Appointments** — book/edit/reschedule/cancel/delete, status tracking, double-booking prevention.
- **Electronic Medical Records** — vitals (height/weight/BMI), allergies, medical history, medications, doctor's notes, visit timeline, per patient.
- **Prescriptions** — full CRUD with dynamic medicine rows, downloadable as a real PDF (client-side, via jsPDF).
- **Analytics & Reports** — hospital overview, patient statistics, doctor performance, appointment analytics, revenue charts (UI estimate), department statistics, and a one-click PDF export of the whole report.
- **Settings** — hospital profile (with logo upload), user profile shortcut, user management (create/edit/delete staff sign-in accounts), theme (light/dark/system), notification preferences, and security settings (2FA toggle, session timeout, log out of all devices).
- **Global search** — search patients, doctors, appointments, and prescriptions from anywhere in the app.
- **Role-based navigation** — Administrator / Doctor / Front Desk see different sidebar items.
- **Dark mode** — persisted Light/Dark/System theme; see "Dark Mode" below for exactly what's themed.
- **Polish** — loading skeletons, empty states, a 404 page, a React error boundary, confirmation dialogs on every destructive action, a mobile sidebar drawer, a "skip to content" link, and consistent toast notifications.

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (class-based dark mode)
- **React Router DOM**
- **Recharts** (dashboard + reports charts)
- **Framer Motion** (page transitions, drawers, staggered lists)
- **Lucide React** (icons)
- **React Toastify** (toast notifications)
- **jsPDF** (client-side PDF export for prescriptions and reports)

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL. Sign in with the built-in admin account:

| Role          | Email                    | Password    |
|---------------|---------------------------|-------------|
| Administrator | admin@medtrack.io         | admin123    |

The app starts with a clean slate — no sample patients, doctors, appointments, prescriptions, or medical records. Add your own via each module's "Add" button; every list, dashboard KPI, and report figure updates from that data automatically.

From **Settings → User Management**, the Administrator account can create additional sign-in accounts (Administrator / Doctor / Front Desk) — anyone added there can log in immediately with the email and temporary password set for them.

### Other scripts

```bash
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build locally
```

## Data & Persistence

There is no backend. Every module reads/writes its own `localStorage` key on first use, initializing to an empty state the first time it's read, so the app is fully usable offline and state survives a refresh. Clearing your browser's site data resets everything back to that clean, empty state. See `PROJECT_MEMORY.md` for the exact key names and data shapes.

## Dark Mode — What's Themed

Dark mode (Settings → Theme, or the toggle in the top bar) fully covers the app shell — sidebar, top bar, global search, page background — and is native throughout the Analytics & Reports and Settings modules. Content cards across the earlier modules (Patients, Doctors, Appointments, Prescriptions, Dashboard, Records, Profile) intentionally stay on a light surface, the same way many data-dense clinical tools keep tables and forms on a fixed light background regardless of the app's theme. This is a deliberate, documented design choice (see `src/hooks/ThemeContext.jsx`), not a bug.

## Project Structure

```
src/
  components/
    ui/          # Reusable design-system primitives (Button, Card, Input, Modal, ...)
    layout/       # AppShell, Sidebar, Topbar, GlobalSearch, ComingSoon
    ErrorBoundary.jsx
  features/
    auth/         # Login
    dashboard/    # Dashboard + its charts
    patients/     # Patients CRUD + EMR
    doctors/      # Doctors CRUD + scheduling
    appointments/ # Appointments CRUD + booking
    prescriptions/# Prescriptions CRUD + PDF export
    records/      # Medical Records directory (entry point into EMR)
    reports/      # Analytics & Reports
    settings/     # Settings (hospital profile, theme, notifications, security)
    profile/      # User profile
    errors/       # 404 page
  hooks/          # useAuth, AuthContext, ThemeContext
  lib/            # cn(), globalSearch, toast helper
  routes/         # ProtectedRoute
```

See `PROJECT_MEMORY.md` for the full architectural reference, data models, and sprint history.

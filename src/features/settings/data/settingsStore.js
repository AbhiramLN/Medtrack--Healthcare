// src/features/settings/data/settingsStore.js
//
// LocalStorage-backed persistence for the Settings module. Three
// independent keys (hospital profile / notifications / security) so
// each Settings tab can read/write its own slice without clobbering
// the others. Mirrors the read/write shape used by every other store
// in the app (patientsStore.js, doctorsStore.js, etc).

const HOSPITAL_KEY = "medtrack_hospital_profile";
const NOTIFICATIONS_KEY = "medtrack_notification_prefs";
const SECURITY_KEY = "medtrack_security_prefs";

const DEFAULT_HOSPITAL_PROFILE = {
  name: "MedTrack General Hospital",
  tagline: "Comprehensive care, every visit.",
  phone: "+91 80 4567 1234",
  email: "contact@medtrackhospital.in",
  address: "142 MG Road, Indiranagar",
  city: "Bengaluru",
  state: "Karnataka",
  pincode: "560038",
  website: "www.medtrackhospital.in",
  openingTime: "08:00",
  closingTime: "20:00",
  logoUrl: "",
};

const DEFAULT_NOTIFICATION_PREFS = {
  emailAppointments: true,
  emailPrescriptions: true,
  smsReminders: true,
  smsAlerts: false,
  pushNotifications: true,
  weeklyDigest: false,
};

const DEFAULT_SECURITY_PREFS = {
  twoFactorEnabled: false,
  loginAlerts: true,
  sessionTimeoutMinutes: 30,
};

function readKey(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function writeKey(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable — fail silently, matching every other store.
  }
}

export function getHospitalProfile() {
  return readKey(HOSPITAL_KEY, DEFAULT_HOSPITAL_PROFILE);
}

export function saveHospitalProfile(profile) {
  const updated = { ...getHospitalProfile(), ...profile };
  writeKey(HOSPITAL_KEY, updated);
  return updated;
}

export function getNotificationPrefs() {
  return readKey(NOTIFICATIONS_KEY, DEFAULT_NOTIFICATION_PREFS);
}

export function saveNotificationPrefs(prefs) {
  const updated = { ...getNotificationPrefs(), ...prefs };
  writeKey(NOTIFICATIONS_KEY, updated);
  return updated;
}

export function getSecurityPrefs() {
  return readKey(SECURITY_KEY, DEFAULT_SECURITY_PREFS);
}

export function saveSecurityPrefs(prefs) {
  const updated = { ...getSecurityPrefs(), ...prefs };
  writeKey(SECURITY_KEY, updated);
  return updated;
}

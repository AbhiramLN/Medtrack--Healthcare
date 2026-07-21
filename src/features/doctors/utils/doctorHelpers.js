// src/features/doctors/utils/doctorHelpers.js
//
// Shared constants + pure functions for the Doctors module. Mirrors
// the shape of patients/utils/patientHelpers.js but stays independent
// so this module has no runtime dependency on Patients — the one
// exception is a read-only lookup into the patients store to show a
// doctor's real assigned-patient list, which is intentional (see
// doctors/components/AssignedPatientsList.jsx).

export const AVAILABILITY_CONFIG = {
  available: { label: "Available", tone: "pine" },
  busy: { label: "Busy", tone: "amber" },
  "on-leave": { label: "On Leave", tone: "neutral" },
};

export const AVAILABILITY_OPTIONS = [
  { value: "available", label: "Available" },
  { value: "busy", label: "Busy" },
  { value: "on-leave", label: "On Leave" },
];

export const GENDER_OPTIONS = [
  { value: "Female", label: "Female" },
  { value: "Male", label: "Male" },
  { value: "Other", label: "Other" },
];

export const DEPARTMENTS = [
  "Cardiology",
  "Orthopedics",
  "Pediatrics",
  "Neurology",
  "General Medicine",
  "Dermatology",
  "Gynecology",
  "ENT",
  "Psychiatry",
  "Oncology",
  "Ophthalmology",
  "Urology",
  "Endocrinology",
  "Pulmonology",
  "Nephrology",
  "Gastroenterology",
];

export const EXPERIENCE_RANGE_OPTIONS = [
  { value: "0-5", label: "0 – 5 yrs" },
  { value: "6-10", label: "6 – 10 yrs" },
  { value: "11-15", label: "11 – 15 yrs" },
  { value: "16-plus", label: "16+ yrs" },
];

export const SORT_OPTIONS = [
  { value: "name-asc", label: "Name (A → Z)" },
  { value: "name-desc", label: "Name (Z → A)" },
  { value: "experience-desc", label: "Experience (High → Low)" },
  { value: "experience-asc", label: "Experience (Low → High)" },
  { value: "rating-desc", label: "Rating (High → Low)" },
];

export const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function defaultWeeklySchedule() {
  return WEEK_DAYS.map((day) => ({
    day,
    start: day === "Sunday" ? "" : "09:00",
    end: day === "Sunday" ? "" : "17:00",
    available: day !== "Sunday",
  }));
}

export function calcAge(dob) {
  if (!dob) return "";
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

export function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", options);
}

/** Formats a 24-hour "HH:mm" string as 12-hour "h:mm AM/PM". */
export function formatTime12h(value) {
  if (!value) return "—";
  const [hoursStr, minutesStr] = value.split(":");
  const hours = parseInt(hoursStr, 10);
  if (Number.isNaN(hours)) return value;
  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHours}:${minutesStr} ${period}`;
}

export function formatConsultationHours(hours) {
  if (!hours?.start || !hours?.end) return "Not set";
  return `${formatTime12h(hours.start)} – ${formatTime12h(hours.end)}`;
}

function matchesExperienceRange(years, range) {
  if (!range) return true;
  if (range === "0-5") return years <= 5;
  if (range === "6-10") return years >= 6 && years <= 10;
  if (range === "11-15") return years >= 11 && years <= 15;
  if (range === "16-plus") return years >= 16;
  return true;
}

/** Builds a de-duplicated, alphabetized option list from live doctor data. */
export function uniqueOptionsFrom(doctors, field) {
  return Array.from(new Set(doctors.map((doctor) => doctor[field]).filter(Boolean))).sort();
}

/**
 * Runs the full search → filter → sort pipeline used by the Doctors
 * list page.
 */
export function filterAndSortDoctors(
  doctors,
  { search = "", department = "", specialization = "", availability = "", experienceRange = "", sortBy = "name-asc" } = {}
) {
  const term = search.trim().toLowerCase();

  let result = doctors.filter((doctor) => {
    const matchesSearch =
      !term ||
      doctor.name.toLowerCase().includes(term) ||
      doctor.department.toLowerCase().includes(term) ||
      doctor.specialization.toLowerCase().includes(term) ||
      doctor.email.toLowerCase().includes(term);

    const matchesDepartment = !department || doctor.department === department;
    const matchesSpecialization = !specialization || doctor.specialization === specialization;
    const matchesAvailability = !availability || doctor.availability === availability;
    const matchesExperience = matchesExperienceRange(doctor.experienceYears, experienceRange);

    return matchesSearch && matchesDepartment && matchesSpecialization && matchesAvailability && matchesExperience;
  });

  result = [...result].sort((a, b) => {
    switch (sortBy) {
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "experience-desc":
        return b.experienceYears - a.experienceYears;
      case "experience-asc":
        return a.experienceYears - b.experienceYears;
      case "rating-desc":
        return (b.performance?.rating || 0) - (a.performance?.rating || 0);
      case "name-asc":
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return result;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s-]{7,15}$/;
const PINCODE_PATTERN = /^\d{4,6}$/;

/**
 * Validates the Add/Edit Doctor form. Returns an errors object keyed
 * by field path; an empty object means the form is valid.
 */
export function validateDoctorForm(form) {
  const errors = {};

  if (!form.name?.trim()) errors.name = "Full name is required.";
  if (!form.gender) errors.gender = "Gender is required.";
  if (!form.dob) errors.dob = "Date of birth is required.";
  if (!form.department) errors.department = "Department is required.";
  if (!form.specialization?.trim()) errors.specialization = "Specialization is required.";
  if (form.experienceYears === "" || form.experienceYears === null || form.experienceYears === undefined) {
    errors.experienceYears = "Years of experience is required.";
  } else if (Number(form.experienceYears) < 0 || Number(form.experienceYears) > 60) {
    errors.experienceYears = "Enter a realistic number of years.";
  }
  if (!form.availability) errors.availability = "Availability status is required.";
  if (!form.consultationHours?.start || !form.consultationHours?.end) {
    errors["consultationHours.start"] = "Consultation hours are required.";
  }

  if (!form.phone?.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_PATTERN.test(form.phone.trim())) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!form.email?.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.address?.trim()) errors.address = "Address is required.";
  if (!form.city?.trim()) errors.city = "City is required.";
  if (!form.state?.trim()) errors.state = "State is required.";
  if (form.pincode && !PINCODE_PATTERN.test(form.pincode.trim())) {
    errors.pincode = "Enter a valid pincode.";
  }

  return errors;
}

/** Builds a blank form shape for the Add Doctor page. */
export function emptyDoctorForm() {
  return {
    name: "",
    gender: "",
    dob: "",
    department: "",
    specialization: "",
    qualifications: [],
    experienceYears: "",
    availability: "available",
    consultationHours: { start: "09:00", end: "17:00" },
    hospitalBranch: "",
    bio: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    joinedOn: new Date().toISOString().slice(0, 10),
    weeklySchedule: defaultWeeklySchedule(),
    performance: { rating: 0, totalConsultations: 0, avgConsultationTime: "—", patientSatisfaction: "—" },
  };
}

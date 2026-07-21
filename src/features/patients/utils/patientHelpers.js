// src/features/patients/utils/patientHelpers.js
//
// Shared constants + pure functions for the Patients module: status/
// tone mapping, filter option lists, the search/filter/sort pipeline
// for the list page, form validation, and small date/age utilities.
// Kept framework-free so it's trivial to unit test independently of
// any component.

export const STATUS_CONFIG = {
  active: { label: "Active", tone: "pine" },
  critical: { label: "Critical", tone: "coral", live: true },
  recovering: { label: "Recovering", tone: "amber" },
  discharged: { label: "Discharged", tone: "neutral" },
};

export const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "critical", label: "Critical" },
  { value: "recovering", label: "Recovering" },
  { value: "discharged", label: "Discharged" },
];

export const GENDER_OPTIONS = [
  { value: "Female", label: "Female" },
  { value: "Male", label: "Male" },
  { value: "Other", label: "Other" },
];

export const BLOOD_GROUP_OPTIONS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export const MARITAL_STATUS_OPTIONS = ["Single", "Married", "Widowed", "Divorced"];

export const RELATION_OPTIONS = ["Spouse", "Parent", "Mother", "Father", "Sibling", "Son", "Daughter", "Guardian", "Friend", "Other"];

export const AGE_RANGE_OPTIONS = [
  { value: "0-18", label: "0 – 18 yrs" },
  { value: "19-35", label: "19 – 35 yrs" },
  { value: "36-50", label: "36 – 50 yrs" },
  { value: "51-plus", label: "51+ yrs" },
];

export const SORT_OPTIONS = [
  { value: "name-asc", label: "Name (A → Z)" },
  { value: "name-desc", label: "Name (Z → A)" },
  { value: "recent-visit", label: "Last Visit (Recent first)" },
  { value: "age-asc", label: "Age (Low → High)" },
  { value: "age-desc", label: "Age (High → Low)" },
];

// Known care providers for the assigned-doctor select. The Doctors
// module isn't built yet, so this stays a static list scoped to
// Patients; it becomes a lookup against real doctor records later.
export const DOCTORS = [
  { name: "Dr. Arjun Rao", department: "Cardiology" },
  { name: "Dr. Kavita Iyer", department: "Orthopedics" },
  { name: "Dr. Sanjay Gupta", department: "Pediatrics" },
  { name: "Dr. Leena Thomas", department: "Neurology" },
  { name: "Dr. Meenal Deshpande", department: "General Medicine" },
  { name: "Dr. Rohan Kapoor", department: "Dermatology" },
];

export function departmentForDoctor(doctorName) {
  return DOCTORS.find((doctor) => doctor.name === doctorName)?.department || "";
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

function matchesAgeRange(age, range) {
  if (!range) return true;
  if (range === "0-18") return age <= 18;
  if (range === "19-35") return age >= 19 && age <= 35;
  if (range === "36-50") return age >= 36 && age <= 50;
  if (range === "51-plus") return age >= 51;
  return true;
}

/**
 * Runs the full search → filter → sort pipeline used by the Patients
 * list page. Kept as one function so the page component stays a thin
 * consumer of the result rather than re-implementing this logic.
 */
export function filterAndSortPatients(patients, { search = "", status = "", gender = "", ageRange = "", sortBy = "name-asc" } = {}) {
  const term = search.trim().toLowerCase();

  let result = patients.filter((patient) => {
    const matchesSearch =
      !term ||
      patient.name.toLowerCase().includes(term) ||
      patient.id.toLowerCase().includes(term) ||
      patient.assignedDoctor.toLowerCase().includes(term) ||
      patient.phone.toLowerCase().includes(term);

    const matchesStatus = !status || patient.status === status;
    const matchesGender = !gender || patient.gender === gender;
    const matchesAge = matchesAgeRange(patient.age, ageRange);

    return matchesSearch && matchesStatus && matchesGender && matchesAge;
  });

  result = [...result].sort((a, b) => {
    switch (sortBy) {
      case "name-desc":
        return b.name.localeCompare(a.name);
      case "recent-visit":
        return new Date(b.lastVisit) - new Date(a.lastVisit);
      case "age-asc":
        return a.age - b.age;
      case "age-desc":
        return b.age - a.age;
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
 * Validates the Add/Edit Patient form. Returns an errors object keyed
 * by field path (dot-notation for nested fields like emergencyContact.phone);
 * an empty object means the form is valid.
 */
export function validatePatientForm(form) {
  const errors = {};

  if (!form.name?.trim()) errors.name = "Full name is required.";
  if (!form.dob) errors.dob = "Date of birth is required.";
  if (!form.gender) errors.gender = "Gender is required.";
  if (!form.bloodGroup) errors.bloodGroup = "Blood group is required.";
  if (!form.status) errors.status = "Status is required.";
  if (!form.assignedDoctor) errors.assignedDoctor = "Assigned doctor is required.";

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

  if (!form.emergencyContact?.name?.trim()) {
    errors["emergencyContact.name"] = "Emergency contact name is required.";
  }
  if (!form.emergencyContact?.relation) {
    errors["emergencyContact.relation"] = "Relationship is required.";
  }
  if (!form.emergencyContact?.phone?.trim()) {
    errors["emergencyContact.phone"] = "Emergency contact phone is required.";
  } else if (!PHONE_PATTERN.test(form.emergencyContact.phone.trim())) {
    errors["emergencyContact.phone"] = "Enter a valid phone number.";
  }

  return errors;
}

/** Builds a blank form shape for the Add Patient page. */
export function emptyPatientForm() {
  return {
    name: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    maritalStatus: "",
    occupation: "",
    status: "active",
    assignedDoctor: "",
    department: "",
    lastVisit: new Date().toISOString().slice(0, 10),
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    allergies: [],
    medicalHistory: [],
    medications: [],
    emergencyContact: { name: "", relation: "", phone: "" },
    insurance: { provider: "", policyNumber: "", validTill: "", coverage: "" },
    upcomingAppointment: null,
  };
}

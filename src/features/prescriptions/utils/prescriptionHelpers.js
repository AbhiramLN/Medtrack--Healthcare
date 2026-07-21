// src/features/prescriptions/utils/prescriptionHelpers.js

export const STATUS_CONFIG = {
  active: { label: "Active", tone: "pine" },
  completed: { label: "Completed", tone: "neutral" },
};

export const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export const SORT_OPTIONS = [
  { value: "date-desc", label: "Date (Newest first)" },
  { value: "date-asc", label: "Date (Oldest first)" },
  { value: "patient-asc", label: "Patient (A → Z)" },
];

export function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", options);
}

let medicineRowCounter = 0;
export function newMedicineRow() {
  medicineRowCounter += 1;
  return { id: `new-${Date.now()}-${medicineRowCounter}`, name: "", dosage: "", frequency: "", duration: "" };
}

export function filterAndSortPrescriptions(
  prescriptions,
  { search = "", status = "", doctorId = "", sortBy = "date-desc" } = {}
) {
  const term = search.trim().toLowerCase();

  let result = prescriptions.filter((rx) => {
    const matchesSearch =
      !term ||
      rx.patientName.toLowerCase().includes(term) ||
      rx.doctorName.toLowerCase().includes(term) ||
      rx.id.toLowerCase().includes(term) ||
      rx.medicines.some((med) => med.name.toLowerCase().includes(term));

    const matchesStatus = !status || rx.status === status;
    const matchesDoctor = !doctorId || rx.doctorId === doctorId;

    return matchesSearch && matchesStatus && matchesDoctor;
  });

  result = [...result].sort((a, b) => {
    switch (sortBy) {
      case "date-asc":
        return new Date(a.date) - new Date(b.date);
      case "patient-asc":
        return a.patientName.localeCompare(b.patientName);
      case "date-desc":
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  return result;
}

export function validatePrescriptionForm(form) {
  const errors = {};

  if (!form.patientId) errors.patientId = "Select a patient.";
  if (!form.doctorId) errors.doctorId = "Select a prescribing doctor.";
  if (!form.date) errors.date = "Select a date.";
  if (!form.status) errors.status = "Select a status.";

  const medicineErrors = form.medicines.map((med) => {
    const rowErrors = {};
    if (!med.name?.trim()) rowErrors.name = "Required";
    if (!med.dosage?.trim()) rowErrors.dosage = "Required";
    if (!med.frequency?.trim()) rowErrors.frequency = "Required";
    if (!med.duration?.trim()) rowErrors.duration = "Required";
    return rowErrors;
  });

  if (form.medicines.length === 0 || medicineErrors.every((row) => Object.keys(row).length > 0)) {
    errors.medicines = "Add at least one complete medicine entry.";
  }
  if (medicineErrors.some((row) => Object.keys(row).length > 0)) {
    errors.medicineRows = medicineErrors;
  }

  return errors;
}

export function emptyPrescriptionForm(defaults = {}) {
  return {
    patientId: "",
    patientName: "",
    doctorId: "",
    doctorName: "",
    department: "",
    date: new Date().toISOString().slice(0, 10),
    medicines: [newMedicineRow()],
    remarks: "",
    status: "active",
    ...defaults,
  };
}

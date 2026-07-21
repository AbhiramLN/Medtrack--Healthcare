// src/features/patients/components/PatientForm.jsx
//
// Shared form powering both Add Patient and Edit Patient. Owns all
// form state and validation; the two pages differ only in initial
// data and what happens on successful submit, so neither needs to
// duplicate any of this logic.

import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import Button from "../../../components/ui/Button";
import PersonalInfoFields from "./form/PersonalInfoFields";
import ContactInfoFields from "./form/ContactInfoFields";
import MedicalInfoFields from "./form/MedicalInfoFields";
import EmergencyInsuranceFields from "./form/EmergencyInsuranceFields";
import { validatePatientForm, calcAge } from "../utils/patientHelpers";

export default function PatientForm({ mode = "add", initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleFieldSet(patch) {
    setForm((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(patch).forEach((key) => delete next[key]);
      return next;
    });
  }

  function handleNestedChange(group, field, value) {
    setForm((prev) => ({ ...prev, [group]: { ...prev[group], [field]: value } }));
    const key = `${group}.${field}`;
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validatePatientForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorEl = document.querySelector('[aria-invalid="true"]');
      firstErrorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    const payload = { ...form, age: calcAge(form.dob) };
    onSubmit(payload);
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">
            {mode === "edit" ? "Edit Patient" : "Add Patient"}
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            {mode === "edit"
              ? "Update this patient's demographic, medical, and administrative details."
              : "Create a new patient record with demographic, medical, and administrative details."}
          </p>
        </div>
      </div>

      <PersonalInfoFields form={form} errors={errors} onChange={handleChange} />
      <ContactInfoFields form={form} errors={errors} onChange={handleChange} />
      <MedicalInfoFields form={form} errors={errors} onChange={handleChange} onFieldSet={handleFieldSet} />
      <EmergencyInsuranceFields form={form} errors={errors} onNestedChange={handleNestedChange} />

      <div className="flex justify-end gap-3 pb-2">
        <Button type="button" variant="secondary" icon={ArrowLeft} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" icon={Save} loading={submitting}>
          {mode === "edit" ? "Save Changes" : "Add Patient"}
        </Button>
      </div>
    </form>
  );
}

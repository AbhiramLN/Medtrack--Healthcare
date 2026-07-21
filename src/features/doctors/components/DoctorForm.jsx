// src/features/doctors/components/DoctorForm.jsx
//
// Shared form powering both Add Doctor and Edit Doctor. Owns all form
// state and validation; the two pages differ only in initial data and
// what happens on successful submit.

import { useState } from "react";
import { ArrowLeft, Save } from "lucide-react";
import Button from "../../../components/ui/Button";
import PersonalInfoFields from "./form/PersonalInfoFields";
import ProfessionalInfoFields from "./form/ProfessionalInfoFields";
import ContactInfoFields from "./form/ContactInfoFields";
import ScheduleFields from "./form/ScheduleFields";
import { validateDoctorForm } from "../utils/doctorHelpers";

export default function DoctorForm({ mode = "add", initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleNestedChange(group, field, value) {
    setForm((prev) => ({ ...prev, [group]: { ...prev[group], [field]: value } }));
    const key = `${group}.${field}`;
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateDoctorForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorEl = document.querySelector('[aria-invalid="true"]');
      firstErrorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    const payload = { ...form, experienceYears: Number(form.experienceYears) };
    onSubmit(payload);
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">
            {mode === "edit" ? "Edit Doctor" : "Add Doctor"}
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            {mode === "edit"
              ? "Update this doctor's professional, contact, and schedule details."
              : "Onboard a new doctor with professional, contact, and schedule details."}
          </p>
        </div>
      </div>

      <PersonalInfoFields form={form} errors={errors} onChange={handleChange} />
      <ProfessionalInfoFields form={form} errors={errors} onChange={handleChange} onNestedChange={handleNestedChange} />
      <ContactInfoFields form={form} errors={errors} onChange={handleChange} />
      <ScheduleFields form={form} onChange={handleChange} />

      <div className="flex justify-end gap-3 pb-2">
        <Button type="button" variant="secondary" icon={ArrowLeft} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" icon={Save} loading={submitting}>
          {mode === "edit" ? "Save Changes" : "Add Doctor"}
        </Button>
      </div>
    </form>
  );
}

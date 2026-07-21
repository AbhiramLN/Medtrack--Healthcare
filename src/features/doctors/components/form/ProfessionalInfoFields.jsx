// src/features/doctors/components/form/ProfessionalInfoFields.jsx
//
// Care-role fields plus a dynamic qualifications tag list — the one
// list-editor this form needs, kept lightweight (add-on-Enter,
// remove-on-click) rather than a full repeatable-row builder since a
// qualification is just a single string, not a multi-field record.

import { X } from "lucide-react";
import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";
import { DEPARTMENTS, AVAILABILITY_OPTIONS } from "../../utils/doctorHelpers";

export default function ProfessionalInfoFields({ form, errors, onChange, onNestedChange }) {
  function addQualification(value) {
    const trimmed = value.trim();
    if (!trimmed || form.qualifications.includes(trimmed)) return;
    onChange("qualifications", [...form.qualifications, trimmed]);
  }

  function removeQualification(qualification) {
    onChange("qualifications", form.qualifications.filter((item) => item !== qualification));
  }

  function handleQualificationKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addQualification(event.currentTarget.value);
      event.currentTarget.value = "";
    }
  }

  return (
    <Card>
      <CardHeader title="Professional Information" subtitle="Department, specialization, and availability" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Department"
          placeholder="Select department"
          required
          value={form.department}
          error={errors.department}
          onChange={(event) => onChange("department", event.target.value)}
        >
          {DEPARTMENTS.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </Select>
        <Input
          label="Specialization"
          required
          placeholder="e.g. Interventional Cardiology"
          value={form.specialization}
          error={errors.specialization}
          onChange={(event) => onChange("specialization", event.target.value)}
        />
        <Input
          label="Years of Experience"
          type="number"
          min="0"
          max="60"
          required
          value={form.experienceYears}
          error={errors.experienceYears}
          onChange={(event) => onChange("experienceYears", event.target.value)}
        />
        <Select
          label="Availability"
          required
          value={form.availability}
          error={errors.availability}
          onChange={(event) => onChange("availability", event.target.value)}
        >
          {AVAILABILITY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Input
          label="Consultation Start Time"
          type="time"
          required
          value={form.consultationHours.start}
          error={errors["consultationHours.start"]}
          onChange={(event) => onNestedChange("consultationHours", "start", event.target.value)}
        />
        <Input
          label="Consultation End Time"
          type="time"
          required
          value={form.consultationHours.end}
          onChange={(event) => onNestedChange("consultationHours", "end", event.target.value)}
        />
        <div className="sm:col-span-2">
          <Input
            label="Hospital / Branch"
            placeholder="e.g. MedTrack Central — Bengaluru"
            value={form.hospitalBranch}
            onChange={(event) => onChange("hospitalBranch", event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <Input
            label="Short Bio"
            placeholder="One or two sentences on focus areas or approach"
            value={form.bio}
            onChange={(event) => onChange("bio", event.target.value)}
          />
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-ink-100">
        <p className="text-sm font-medium text-ink-900 mb-2">Qualifications</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {form.qualifications.map((qualification) => (
            <span key={qualification} className="inline-flex items-center gap-1.5">
              <span className="inline-flex items-center rounded-full bg-pine-50 text-pine-700 text-xs font-medium px-2.5 py-1">
                {qualification}
              </span>
              <button
                type="button"
                onClick={() => removeQualification(qualification)}
                className="text-ink-400 hover:text-coral-600 -ml-1"
                aria-label={`Remove ${qualification}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
          {form.qualifications.length === 0 && <p className="text-sm text-ink-400">No qualifications added.</p>}
        </div>
        <Input placeholder="Type a qualification and press Enter" onKeyDown={handleQualificationKeyDown} />
      </div>
    </Card>
  );
}

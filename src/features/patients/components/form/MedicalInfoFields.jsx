// src/features/patients/components/form/MedicalInfoFields.jsx
//
// Care-assignment fields plus three dynamic list editors (allergies,
// medical history, medications). Each list keeps its own add/remove
// affordance so the form stays usable with zero, one, or many entries
// without ever needing a modal.

import { Plus, X } from "lucide-react";
import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";
import Button from "../../../../components/ui/Button";
import StatusBadge from "../../../../components/ui/StatusBadge";
import { STATUS_OPTIONS, DOCTORS, departmentForDoctor } from "../../utils/patientHelpers";

export default function MedicalInfoFields({ form, errors, onChange, onFieldSet }) {
  function handleDoctorChange(doctorName) {
    onFieldSet({
      assignedDoctor: doctorName,
      department: departmentForDoctor(doctorName),
    });
  }

  function addAllergy(value) {
    const trimmed = value.trim();
    if (!trimmed || form.allergies.includes(trimmed)) return;
    onChange("allergies", [...form.allergies, trimmed]);
  }

  function removeAllergy(allergy) {
    onChange("allergies", form.allergies.filter((item) => item !== allergy));
  }

  function updateHistoryEntry(index, key, value) {
    const next = form.medicalHistory.map((entry, i) => (i === index ? { ...entry, [key]: value } : entry));
    onChange("medicalHistory", next);
  }

  function addHistoryEntry() {
    onChange("medicalHistory", [...form.medicalHistory, { condition: "", diagnosedOn: "", notes: "" }]);
  }

  function removeHistoryEntry(index) {
    onChange("medicalHistory", form.medicalHistory.filter((_, i) => i !== index));
  }

  function updateMedication(index, key, value) {
    const next = form.medications.map((entry, i) => (i === index ? { ...entry, [key]: value } : entry));
    onChange("medications", next);
  }

  function addMedication() {
    onChange("medications", [...form.medications, { name: "", dosage: "", frequency: "" }]);
  }

  function removeMedication(index) {
    onChange("medications", form.medications.filter((_, i) => i !== index));
  }

  return (
    <Card>
      <CardHeader title="Medical Information" subtitle="Care assignment, allergies, history, and medications" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Status"
          required
          value={form.status}
          error={errors.status}
          onChange={(event) => onChange("status", event.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select
          label="Assigned Doctor"
          placeholder="Select doctor"
          required
          value={form.assignedDoctor}
          error={errors.assignedDoctor}
          onChange={(event) => handleDoctorChange(event.target.value)}
        >
          {DOCTORS.map((doctor) => (
            <option key={doctor.name} value={doctor.name}>
              {doctor.name} — {doctor.department}
            </option>
          ))}
        </Select>
      </div>

      {/* Allergies */}
      <div className="mt-5 pt-5 border-t border-ink-100">
        <p className="text-sm font-medium text-ink-900 mb-2">Allergies</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {form.allergies.map((allergy) => (
            <span key={allergy} className="inline-flex items-center gap-1.5">
              <StatusBadge label={allergy} tone="coral" />
              <button
                type="button"
                onClick={() => removeAllergy(allergy)}
                className="text-ink-400 hover:text-coral-600 -ml-1"
                aria-label={`Remove ${allergy}`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
          {form.allergies.length === 0 && <p className="text-sm text-ink-400">No allergies added.</p>}
        </div>
        <AllergyInput onAdd={addAllergy} />
      </div>

      {/* Medical History */}
      <div className="mt-5 pt-5 border-t border-ink-100">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-ink-900">Medical History</p>
          <Button type="button" variant="ghost" size="sm" icon={Plus} onClick={addHistoryEntry}>
            Add Condition
          </Button>
        </div>
        {form.medicalHistory.length === 0 && <p className="text-sm text-ink-400">No conditions recorded.</p>}
        <div className="space-y-3">
          {form.medicalHistory.map((entry, index) => (
            <div key={index} className="grid grid-cols-1 sm:grid-cols-[1fr_140px_auto] gap-2 items-start bg-canvas/60 rounded-lg p-3">
              <Input
                placeholder="Condition"
                value={entry.condition}
                onChange={(event) => updateHistoryEntry(index, "condition", event.target.value)}
              />
              <Input
                type="date"
                value={entry.diagnosedOn}
                onChange={(event) => updateHistoryEntry(index, "diagnosedOn", event.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                icon={X}
                className="h-10 w-10 p-0 self-start justify-self-end sm:justify-self-start text-coral-500 hover:bg-coral-50"
                onClick={() => removeHistoryEntry(index)}
                aria-label="Remove condition"
              />
              <div className="sm:col-span-3">
                <Input
                  placeholder="Notes (optional)"
                  value={entry.notes}
                  onChange={(event) => updateHistoryEntry(index, "notes", event.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Medications */}
      <div className="mt-5 pt-5 border-t border-ink-100">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-ink-900">Current Medications</p>
          <Button type="button" variant="ghost" size="sm" icon={Plus} onClick={addMedication}>
            Add Medication
          </Button>
        </div>
        {form.medications.length === 0 && <p className="text-sm text-ink-400">No medications recorded.</p>}
        <div className="space-y-2">
          {form.medications.map((entry, index) => (
            <div key={index} className="grid grid-cols-1 sm:grid-cols-[1fr_120px_140px_auto] gap-2 items-start">
              <Input
                placeholder="Medication name"
                value={entry.name}
                onChange={(event) => updateMedication(index, "name", event.target.value)}
              />
              <Input
                placeholder="Dosage"
                value={entry.dosage}
                onChange={(event) => updateMedication(index, "dosage", event.target.value)}
              />
              <Input
                placeholder="Frequency"
                value={entry.frequency}
                onChange={(event) => updateMedication(index, "frequency", event.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                icon={X}
                className="h-10 w-10 p-0 text-coral-500 hover:bg-coral-50"
                onClick={() => removeMedication(index)}
                aria-label="Remove medication"
              />
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function AllergyInput({ onAdd }) {
  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      onAdd(event.currentTarget.value);
      event.currentTarget.value = "";
    }
  }

  return (
    <Input
      placeholder="Type an allergy and press Enter"
      onKeyDown={handleKeyDown}
    />
  );
}

// src/features/prescriptions/components/PrescriptionForm.jsx
//
// Shared form powering both Add Prescription and Edit Prescription.
// Owns all form state/validation, including the dynamic medicine
// list (add/remove rows) — mirrors PatientForm/DoctorForm's
// controller pattern from the earlier sprints.

import { useMemo, useState } from "react";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import { getPatients } from "../../patients/data/patientsStore";
import { getDoctors } from "../../doctors/data/doctorsStore";
import { STATUS_OPTIONS, validatePrescriptionForm, newMedicineRow } from "../utils/prescriptionHelpers";

export default function PrescriptionForm({ mode = "add", initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const patients = useMemo(() => getPatients(), []);
  const doctors = useMemo(() => getDoctors(), []);

  function handlePatientChange(patientId) {
    const patient = patients.find((p) => p.id === patientId);
    setForm((prev) => ({ ...prev, patientId, patientName: patient?.name || "" }));
    setErrors((prev) => ({ ...prev, patientId: undefined }));
  }

  function handleDoctorChange(doctorId) {
    const doctor = doctors.find((d) => d.id === doctorId);
    setForm((prev) => ({
      ...prev,
      doctorId,
      doctorName: doctor?.name || "",
      department: doctor?.department || "",
    }));
    setErrors((prev) => ({ ...prev, doctorId: undefined }));
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleMedicineChange(rowId, field, value) {
    setForm((prev) => ({
      ...prev,
      medicines: prev.medicines.map((med) => (med.id === rowId ? { ...med, [field]: value } : med)),
    }));
  }

  function handleAddMedicine() {
    setForm((prev) => ({ ...prev, medicines: [...prev.medicines, newMedicineRow()] }));
  }

  function handleRemoveMedicine(rowId) {
    setForm((prev) => ({ ...prev, medicines: prev.medicines.filter((med) => med.id !== rowId) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validatePrescriptionForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    onSubmit(form);
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">
          {mode === "edit" ? "Edit Prescription" : "New Prescription"}
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          {mode === "edit"
            ? "Update medicines, dosage, and remarks for this prescription."
            : "Create a new prescription with medicines, dosage, and instructions."}
        </p>
      </div>

      <Card>
        <CardHeader title="Prescription Details" subtitle="Patient, doctor, and date" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Patient"
            required
            placeholder="Select a patient"
            value={form.patientId}
            error={errors.patientId}
            onChange={(event) => handlePatientChange(event.target.value)}
          >
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.name} ({patient.id})
              </option>
            ))}
          </Select>

          <Select
            label="Prescribing Doctor"
            required
            placeholder="Select a doctor"
            value={form.doctorId}
            error={errors.doctorId}
            onChange={(event) => handleDoctorChange(event.target.value)}
          >
            {doctors.map((doctor) => (
              <option key={doctor.id} value={doctor.id}>
                {doctor.name} — {doctor.department}
              </option>
            ))}
          </Select>

          <div>
            <label className="block text-sm font-medium text-ink-900 mb-1.5">
              Date<span className="text-coral-500 ml-0.5">*</span>
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(event) => handleChange("date", event.target.value)}
              className="w-full h-10 rounded-lg border border-ink-100 bg-white text-sm text-ink-900 px-3 focus:outline-none focus:ring-2 focus:ring-pine-500/30 focus:border-pine-500"
            />
            {errors.date && <p className="mt-1.5 text-xs text-coral-600">{errors.date}</p>}
          </div>

          <Select
            label="Status"
            required
            value={form.status}
            error={errors.status}
            onChange={(event) => handleChange("status", event.target.value)}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Medicines"
          subtitle="Name, dosage, frequency, and duration for each medicine"
          action={
            <Button type="button" variant="secondary" size="sm" icon={Plus} onClick={handleAddMedicine}>
              Add Medicine
            </Button>
          }
        />

        {errors.medicines && <p className="mb-3 text-xs text-coral-600">{errors.medicines}</p>}

        <div className="space-y-3">
          {form.medicines.map((med, index) => {
            const rowError = errors.medicineRows?.[index] || {};
            return (
              <div
                key={med.id}
                className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr_1fr_1fr_auto] gap-3 items-start p-3 rounded-lg bg-canvas/60"
              >
                <Input
                  label={index === 0 ? "Medicine" : undefined}
                  placeholder="e.g. Amoxicillin"
                  value={med.name}
                  error={rowError.name}
                  onChange={(event) => handleMedicineChange(med.id, "name", event.target.value)}
                />
                <Input
                  label={index === 0 ? "Dosage" : undefined}
                  placeholder="e.g. 500mg"
                  value={med.dosage}
                  error={rowError.dosage}
                  onChange={(event) => handleMedicineChange(med.id, "dosage", event.target.value)}
                />
                <Input
                  label={index === 0 ? "Frequency" : undefined}
                  placeholder="e.g. Twice daily"
                  value={med.frequency}
                  error={rowError.frequency}
                  onChange={(event) => handleMedicineChange(med.id, "frequency", event.target.value)}
                />
                <Input
                  label={index === 0 ? "Duration" : undefined}
                  placeholder="e.g. 7 days"
                  value={med.duration}
                  error={rowError.duration}
                  onChange={(event) => handleMedicineChange(med.id, "duration", event.target.value)}
                />
                <div className={index === 0 ? "mt-7" : ""}>
                  <Button
                    type="button"
                    variant="ghost"
                    icon={Trash2}
                    className="h-10 w-10 p-0 text-coral-500 hover:bg-coral-50 hover:text-coral-600"
                    disabled={form.medicines.length === 1}
                    onClick={() => handleRemoveMedicine(med.id)}
                    aria-label="Remove medicine"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <Card>
        <CardHeader title="Remarks" subtitle="Instructions, follow-up notes, or precautions" />
        <Textarea
          placeholder="e.g. Take medicines after food. Follow up in 2 weeks."
          value={form.remarks}
          onChange={(event) => handleChange("remarks", event.target.value)}
        />
      </Card>

      <div className="flex justify-end gap-3 pb-2">
        <Button type="button" variant="secondary" icon={ArrowLeft} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" icon={Save} loading={submitting}>
          {mode === "edit" ? "Save Changes" : "Create Prescription"}
        </Button>
      </div>
    </form>
  );
}

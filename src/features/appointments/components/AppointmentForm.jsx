// src/features/appointments/components/AppointmentForm.jsx
//
// Shared form powering Book Appointment, Edit Appointment, and
// Reschedule — all rendered inside <Modal/> rather than a full page,
// since booking is a quick, frequent action. Owns its own state/
// validation exactly like PatientForm/DoctorForm; the caller only
// supplies initialData and onSubmit.

import { useMemo, useState } from "react";
import { Save } from "lucide-react";
import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";
import Textarea from "../../../components/ui/Textarea";
import { getPatients } from "../../patients/data/patientsStore";
import { getDoctors } from "../../doctors/data/doctorsStore";
import { getAppointments } from "../data/appointmentsStore";
import {
  APPOINTMENT_TYPES,
  STATUS_OPTIONS,
  TIME_SLOTS,
  formatTime12h,
  validateAppointmentForm,
} from "../utils/appointmentHelpers";

export default function AppointmentForm({ initialData, excludeId = null, onSubmit, onCancel, submitLabel = "Book Appointment" }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const patients = useMemo(() => getPatients(), []);
  const doctors = useMemo(() => getDoctors(), []);
  const existingAppointments = useMemo(() => getAppointments(), []);

  const takenSlots = useMemo(() => {
    if (!form.doctorId || !form.date) return new Set();
    return new Set(
      existingAppointments
        .filter(
          (appt) =>
            appt.id !== excludeId &&
            appt.doctorId === form.doctorId &&
            appt.date === form.date &&
            appt.status !== "cancelled"
        )
        .map((appt) => appt.time)
    );
  }, [existingAppointments, form.doctorId, form.date, excludeId]);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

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
    setErrors((prev) => ({ ...prev, doctorId: undefined, time: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateAppointmentForm(form, existingAppointments, excludeId);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    onSubmit(form);
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
          label="Doctor"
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
          label="Time Slot"
          required
          placeholder="Select a time"
          value={form.time}
          error={errors.time}
          onChange={(event) => handleChange("time", event.target.value)}
          hint={form.doctorId && form.date ? "Unavailable slots for this doctor are grayed out." : undefined}
        >
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot} disabled={takenSlots.has(slot) && slot !== form.time}>
              {formatTime12h(slot)} {takenSlots.has(slot) && slot !== form.time ? "— Booked" : ""}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Appointment Type"
          required
          value={form.type}
          error={errors.type}
          onChange={(event) => handleChange("type", event.target.value)}
        >
          {APPOINTMENT_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>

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

      <Textarea
        label="Reason for Visit"
        placeholder="e.g. Follow-up on blood pressure medication"
        value={form.reason}
        onChange={(event) => handleChange("reason", event.target.value)}
      />

      <Textarea
        label="Notes"
        rows={2}
        placeholder="Internal notes (optional)"
        value={form.notes}
        onChange={(event) => handleChange("notes", event.target.value)}
      />

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" icon={Save} loading={submitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}

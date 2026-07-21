// src/features/patients/PatientDetailsPage.jsx
//
// Route: "/patients/:id" (see src/App.jsx). Read-only clinical
// profile: personal/contact info, medical history, allergies,
// medications, emergency contact, insurance, upcoming appointment,
// and assigned doctor — each its own Card so the page scans like a
// chart, not a single dense form.

import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Cake,
  Briefcase,
  Heart,
  AlertTriangle,
  Pill,
  Users as UsersIcon,
  ShieldCheck,
  CalendarClock,
  Stethoscope,
  Search,
} from "lucide-react";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import StatusBadge from "../../components/ui/StatusBadge";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import PatientProfileHeader from "./components/PatientProfileHeader";
import InfoRow from "./components/InfoRow";
import { getPatientById, deletePatient } from "./data/patientsStore";
import { formatDate } from "./utils/patientHelpers";

export default function PatientDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient] = useState(() => getPatientById(id));
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!patient) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24">
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Search className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">Patient not found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          This patient record may have been removed or the link is incorrect.
        </p>
        <Button variant="secondary" icon={ArrowLeft} className="mt-4" onClick={() => navigate("/patients")}>
          Back to Patients
        </Button>
      </div>
    );
  }

  function handleDelete() {
    setDeleting(true);
    deletePatient(patient.id);
    setDeleting(false);
    setConfirmingDelete(false);
    toast.success(`${patient.name}'s record has been removed.`);
    navigate("/patients");
  }

  return (
    <div className="space-y-5">
      <Link
        to="/patients"
        className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-pine-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Patients
      </Link>

      <PatientProfileHeader
        patient={patient}
        onEdit={() => navigate(`/patients/${patient.id}/edit`)}
        onDelete={() => setConfirmingDelete(true)}
        onViewRecords={() => navigate(`/patients/${patient.id}/records`)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left column */}
        <div className="space-y-5">
          <Card>
            <CardHeader title="Personal Information" subtitle="Demographic and identity details" />
            <InfoRow icon={User} label="Full Name" value={patient.name} />
            <InfoRow icon={Cake} label="Date of Birth" value={`${formatDate(patient.dob)} (${patient.age} yrs)`} />
            <InfoRow icon={Heart} label="Marital Status" value={patient.maritalStatus} />
            <InfoRow icon={Briefcase} label="Occupation" value={patient.occupation} />
          </Card>

          <Card>
            <CardHeader title="Contact Information" subtitle="How to reach the patient" />
            <InfoRow icon={Phone} label="Phone Number" value={patient.phone} />
            <InfoRow icon={Mail} label="Email Address" value={patient.email} />
            <InfoRow
              icon={MapPin}
              label="Address"
              value={`${patient.address}, ${patient.city}, ${patient.state} ${patient.pincode || ""}`}
            />
          </Card>

          <Card>
            <CardHeader title="Emergency Contact" subtitle="Who to notify in an emergency" />
            <InfoRow icon={UsersIcon} label="Contact Name" value={patient.emergencyContact?.name} />
            <InfoRow icon={Heart} label="Relationship" value={patient.emergencyContact?.relation} />
            <InfoRow icon={Phone} label="Phone Number" value={patient.emergencyContact?.phone} />
          </Card>

          <Card>
            <CardHeader title="Insurance Details" subtitle="Coverage and policy information" />
            <InfoRow icon={ShieldCheck} label="Provider" value={patient.insurance?.provider} />
            <InfoRow icon={ShieldCheck} label="Policy Number" value={patient.insurance?.policyNumber} />
            <InfoRow icon={CalendarClock} label="Valid Till" value={formatDate(patient.insurance?.validTill)} />
            <InfoRow icon={ShieldCheck} label="Coverage Amount" value={patient.insurance?.coverage} />
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          <Card>
            <CardHeader title="Medical History" subtitle="Diagnosed conditions and clinical notes" />
            {patient.medicalHistory?.length ? (
              <div className="space-y-3">
                {patient.medicalHistory.map((entry, index) => (
                  <div key={index} className="pl-3 border-l-2 border-pine-200">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-ink-900">{entry.condition}</p>
                      <span className="text-xs text-ink-400 whitespace-nowrap">{formatDate(entry.diagnosedOn)}</span>
                    </div>
                    {entry.notes && <p className="text-sm text-ink-400 mt-1">{entry.notes}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-400">No recorded medical history.</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Allergies" subtitle="Known allergens to flag before treatment" />
            {patient.allergies?.length ? (
              <div className="flex flex-wrap gap-2">
                {patient.allergies.map((allergy) => (
                  <StatusBadge key={allergy} label={allergy} tone="coral" />
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-400">No known allergies.</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Current Medications" subtitle="Active prescriptions" />
            {patient.medications?.length ? (
              <div className="space-y-1">
                {patient.medications.map((med, index) => (
                  <InfoRow
                    key={index}
                    icon={Pill}
                    label={med.name}
                    value={`${med.dosage} · ${med.frequency}`}
                  />
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-400">No active medications.</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Upcoming Appointment" subtitle="Next scheduled visit" />
            {patient.upcomingAppointment ? (
              <div className="rounded-lg bg-pine-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-ink-900">{patient.upcomingAppointment.type}</p>
                  <span className="text-xs font-medium text-pine-700">
                    {formatDate(patient.upcomingAppointment.date)}
                  </span>
                </div>
                <p className="text-sm text-ink-600 mt-1">{patient.upcomingAppointment.time}</p>
                <p className="text-xs text-ink-400 mt-2">
                  {patient.upcomingAppointment.doctor} · {patient.upcomingAppointment.department}
                </p>
              </div>
            ) : (
              <p className="text-sm text-ink-400">No upcoming appointment scheduled.</p>
            )}
          </Card>

          <Card>
            <CardHeader title="Assigned Doctor" subtitle="Primary care provider" />
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-pine-50 flex items-center justify-center shrink-0">
                <Stethoscope className="h-5 w-5 text-pine-600" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-medium text-ink-900">{patient.assignedDoctor}</p>
                <p className="text-xs text-ink-400">{patient.department}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmingDelete}
        title="Delete this patient record?"
        description={`This will permanently remove ${patient.name} (${patient.id}) from your patient records. This action cannot be undone.`}
        confirmLabel="Delete Patient"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmingDelete(false)}
      />
    </div>
  );
}

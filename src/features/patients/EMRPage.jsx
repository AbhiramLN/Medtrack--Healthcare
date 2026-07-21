// src/features/patients/EMRPage.jsx
//
// Route: "/patients/:id/records" (see src/App.jsx). The dedicated EMR
// view for a single patient — separate from PatientDetailsPage
// (demographics/contact/insurance) so this page stays focused purely
// on clinical record-keeping: vitals, allergies, medical history,
// medications, doctor's notes, and a visit timeline.

import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, Search, FileText, Pill, AlertTriangle } from "lucide-react";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Avatar from "../../components/ui/Avatar";
import StatusBadge from "../../components/ui/StatusBadge";
import InfoRow from "./components/InfoRow";
import VitalsCard from "./components/emr/VitalsCard";
import DoctorNotesCard from "./components/emr/DoctorNotesCard";
import VisitTimelineCard from "./components/emr/VisitTimelineCard";
import { getPatientById } from "./data/patientsStore";
import { getEMR, updateVitals, addDoctorNote } from "./data/emrStore";
import { formatDate } from "./utils/patientHelpers";

export default function EMRPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient] = useState(() => getPatientById(id));
  const [emr, setEmr] = useState(() => (patient ? getEMR(id) : null));

  if (!patient || !emr) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24">
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Search className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">Patient not found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          This patient's medical record may have been removed or the link is incorrect.
        </p>
        <Button variant="secondary" icon={ArrowLeft} className="mt-4" onClick={() => navigate("/records")}>
          Back to Records
        </Button>
      </div>
    );
  }

  function handleSaveVitals(vitals) {
    setEmr(updateVitals(patient.id, vitals));
  }

  function handleAddNote(note) {
    setEmr(addDoctorNote(patient.id, note));
  }

  return (
    <div className="space-y-5">
      <Link
        to="/records"
        className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-pine-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Records
      </Link>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Avatar name={patient.name} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-semibold text-ink-900">{patient.name}'s Medical Record</h1>
              </div>
              <p className="text-sm text-ink-400 font-mono mt-0.5">{patient.id}</p>
              <p className="text-xs text-ink-400 mt-1">Last visit {formatDate(patient.lastVisit)}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigate(`/patients/${patient.id}`)}>
              View Profile
            </Button>
            <Button variant="primary" onClick={() => navigate(`/prescriptions/new?patientId=${patient.id}`)}>
              New Prescription
            </Button>
          </div>
        </div>
      </Card>

      <VitalsCard patient={patient} emr={emr} onSaveVitals={handleSaveVitals} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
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
            <p className="text-sm text-ink-400 flex items-center gap-2">
              <FileText className="h-4 w-4" aria-hidden="true" /> No recorded medical history.
            </p>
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
            <p className="text-sm text-ink-400 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" /> No known allergies.
            </p>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader title="Current Medications" subtitle="Active prescriptions on file" />
        {patient.medications?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            {patient.medications.map((med, index) => (
              <InfoRow key={index} icon={Pill} label={med.name} value={`${med.dosage} · ${med.frequency}`} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-400">No active medications.</p>
        )}
      </Card>

      <DoctorNotesCard notes={emr.doctorNotes} onAddNote={handleAddNote} />

      <VisitTimelineCard visits={emr.visitHistory} />
    </div>
  );
}

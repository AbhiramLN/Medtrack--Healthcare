// src/features/patients/EditPatientPage.jsx
//
// Route: "/patients/:id/edit" (see src/App.jsx). Loads the existing
// record, hands it to the shared PatientForm as initialData, and
// persists changes via the patients store on submit.

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Search } from "lucide-react";
import Button from "../../components/ui/Button";
import PatientForm from "./components/PatientForm";
import { getPatientById, updatePatient } from "./data/patientsStore";

export default function EditPatientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient] = useState(() => getPatientById(id));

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

  function handleSubmit(data) {
    const updated = updatePatient(patient.id, data);
    toast.success(`${updated.name}'s record has been updated.`);
    navigate(`/patients/${updated.id}`);
  }

  return (
    <PatientForm
      mode="edit"
      initialData={patient}
      onSubmit={handleSubmit}
      onCancel={() => navigate(`/patients/${patient.id}`)}
    />
  );
}

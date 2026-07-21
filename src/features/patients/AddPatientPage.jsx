// src/features/patients/AddPatientPage.jsx
//
// Route: "/patients/new" (see src/App.jsx). Thin wrapper around the
// shared PatientForm: supplies a blank record and persists via the
// patients store on submit.

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import PatientForm from "./components/PatientForm";
import { addPatient } from "./data/patientsStore";
import { emptyPatientForm } from "./utils/patientHelpers";

export default function AddPatientPage() {
  const navigate = useNavigate();

  function handleSubmit(data) {
    const created = addPatient(data);
    toast.success(`${created.name} was added to your patient records.`);
    navigate(`/patients/${created.id}`);
  }

  return (
    <PatientForm
      mode="add"
      initialData={emptyPatientForm()}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/patients")}
    />
  );
}

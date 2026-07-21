// src/features/prescriptions/AddPrescriptionPage.jsx
//
// Route: "/prescriptions/new" (see src/App.jsx). Supports an optional
// ?patientId= query param so the EMR page's "New Prescription" button
// and the Patient details page can deep-link straight into a
// pre-filled form.

import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import PrescriptionForm from "./components/PrescriptionForm";
import { addPrescription } from "./data/prescriptionsStore";
import { emptyPrescriptionForm } from "./utils/prescriptionHelpers";
import { getPatientById } from "../patients/data/patientsStore";

export default function AddPrescriptionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const patientId = searchParams.get("patientId");
  const preselectedPatient = patientId ? getPatientById(patientId) : null;

  function handleSubmit(data) {
    const created = addPrescription(data);
    toast.success(`Prescription ${created.id} created for ${created.patientName}.`);
    navigate(`/prescriptions/${created.id}`);
  }

  return (
    <PrescriptionForm
      mode="add"
      initialData={emptyPrescriptionForm(
        preselectedPatient ? { patientId: preselectedPatient.id, patientName: preselectedPatient.name } : {}
      )}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/prescriptions")}
    />
  );
}

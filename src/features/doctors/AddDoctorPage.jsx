// src/features/doctors/AddDoctorPage.jsx
//
// Route: "/doctors/new" (see src/App.jsx). Thin wrapper around the
// shared DoctorForm: supplies a blank record and persists via the
// doctors store on submit.

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import DoctorForm from "./components/DoctorForm";
import { addDoctor } from "./data/doctorsStore";
import { emptyDoctorForm } from "./utils/doctorHelpers";

export default function AddDoctorPage() {
  const navigate = useNavigate();

  function handleSubmit(data) {
    const created = addDoctor(data);
    toast.success(`${created.name} was added to your doctor roster.`);
    navigate(`/doctors/${created.id}`);
  }

  return (
    <DoctorForm
      mode="add"
      initialData={emptyDoctorForm()}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/doctors")}
    />
  );
}

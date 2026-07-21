// src/features/doctors/EditDoctorPage.jsx
//
// Route: "/doctors/:id/edit" (see src/App.jsx). Loads the existing
// record, hands it to the shared DoctorForm as initialData, and
// persists changes via the doctors store on submit.

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Search } from "lucide-react";
import Button from "../../components/ui/Button";
import DoctorForm from "./components/DoctorForm";
import { getDoctorById, updateDoctor } from "./data/doctorsStore";

export default function EditDoctorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor] = useState(() => getDoctorById(id));

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24">
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Search className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">Doctor not found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          This doctor profile may have been removed or the link is incorrect.
        </p>
        <Button variant="secondary" icon={ArrowLeft} className="mt-4" onClick={() => navigate("/doctors")}>
          Back to Doctors
        </Button>
      </div>
    );
  }

  function handleSubmit(data) {
    const updated = updateDoctor(doctor.id, data);
    toast.success(`${updated.name}'s profile has been updated.`);
    navigate(`/doctors/${updated.id}`);
  }

  return (
    <DoctorForm
      mode="edit"
      initialData={doctor}
      onSubmit={handleSubmit}
      onCancel={() => navigate(`/doctors/${doctor.id}`)}
    />
  );
}

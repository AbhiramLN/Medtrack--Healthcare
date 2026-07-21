// src/features/prescriptions/EditPrescriptionPage.jsx
//
// Route: "/prescriptions/:id/edit" (see src/App.jsx).

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Search } from "lucide-react";
import Button from "../../components/ui/Button";
import PrescriptionForm from "./components/PrescriptionForm";
import { getPrescriptionById, updatePrescription } from "./data/prescriptionsStore";

export default function EditPrescriptionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prescription] = useState(() => getPrescriptionById(id));

  if (!prescription) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24">
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Search className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
        <p className="text-ink-900 font-medium">Prescription not found</p>
        <p className="text-sm text-ink-400 mt-1 max-w-xs">
          This prescription may have been removed or the link is incorrect.
        </p>
        <Button variant="secondary" icon={ArrowLeft} className="mt-4" onClick={() => navigate("/prescriptions")}>
          Back to Prescriptions
        </Button>
      </div>
    );
  }

  function handleSubmit(data) {
    const updated = updatePrescription(prescription.id, data);
    toast.success(`Prescription ${updated.id} has been updated.`);
    navigate(`/prescriptions/${updated.id}`);
  }

  return (
    <PrescriptionForm
      mode="edit"
      initialData={prescription}
      onSubmit={handleSubmit}
      onCancel={() => navigate(`/prescriptions/${prescription.id}`)}
    />
  );
}

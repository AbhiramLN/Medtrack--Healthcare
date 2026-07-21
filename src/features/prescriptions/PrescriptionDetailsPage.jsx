// src/features/prescriptions/PrescriptionDetailsPage.jsx
//
// Route: "/prescriptions/:id" (see src/App.jsx). Read-only view of a
// single prescription, laid out like a real prescription slip so the
// PDF export (see utils/generatePrescriptionPdf.js) matches what's
// on screen.

import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Search, Download, Pencil, Trash2, Pill } from "lucide-react";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import StatusBadge from "../../components/ui/StatusBadge";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { getPrescriptionById, deletePrescription } from "./data/prescriptionsStore";
import { STATUS_CONFIG, formatDate } from "./utils/prescriptionHelpers";
import { downloadPrescriptionPdf } from "./utils/generatePrescriptionPdf";

export default function PrescriptionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prescription] = useState(() => getPrescriptionById(id));
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [downloading, setDownloading] = useState(false);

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

  const status = STATUS_CONFIG[prescription.status] || STATUS_CONFIG.active;

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadPrescriptionPdf(prescription);
      toast.success("Prescription downloaded as PDF.");
    } catch {
      toast.error("Couldn't generate the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  function handleDelete() {
    setDeleting(true);
    deletePrescription(prescription.id);
    setDeleting(false);
    setConfirmingDelete(false);
    toast.success(`Prescription ${prescription.id} has been removed.`);
    navigate("/prescriptions");
  }

  return (
    <div className="space-y-5">
      <Link
        to="/prescriptions"
        className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-pine-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Prescriptions
      </Link>

      <Card>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-semibold text-ink-900">Prescription {prescription.id}</h1>
              <StatusBadge label={status.label} tone={status.tone} />
            </div>
            <p className="text-sm text-ink-400 mt-1">{formatDate(prescription.date)}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <Button variant="secondary" icon={Pencil} onClick={() => navigate(`/prescriptions/${prescription.id}/edit`)}>
              Edit
            </Button>
            <Button variant="primary" icon={Download} loading={downloading} onClick={handleDownload}>
              Download PDF
            </Button>
            <Button
              variant="danger"
              icon={Trash2}
              onClick={() => setConfirmingDelete(true)}
              aria-label="Delete prescription"
            />
          </div>
        </div>

        <div className="mt-5 pt-5 border-t border-ink-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-ink-400 mb-1">Patient</p>
            <Link to={`/patients/${prescription.patientId}`} className="text-sm font-medium text-pine-600 hover:underline">
              {prescription.patientName}
            </Link>
            <p className="text-xs text-ink-400 font-mono mt-0.5">{prescription.patientId}</p>
          </div>
          <div>
            <p className="text-xs text-ink-400 mb-1">Prescribing Doctor</p>
            <Link to={`/doctors/${prescription.doctorId}`} className="text-sm font-medium text-pine-600 hover:underline">
              {prescription.doctorName}
            </Link>
            <p className="text-xs text-ink-400 mt-0.5">{prescription.department}</p>
          </div>
        </div>
      </Card>

      <Card padded={false} className="overflow-hidden">
        <div className="p-5 pb-0">
          <CardHeader title="Medicines" subtitle="Dosage, frequency, and duration" />
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-ink-100 text-left">
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Medicine</th>
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Dosage</th>
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Frequency</th>
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Duration</th>
              </tr>
            </thead>
            <tbody>
              {prescription.medicines.map((med) => (
                <tr key={med.id} className="border-b border-ink-100 last:border-0">
                  <td className="px-5 py-3 font-medium text-ink-900 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <Pill className="h-3.5 w-3.5 text-pine-500" aria-hidden="true" />
                      {med.name}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{med.dosage}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{med.frequency}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{med.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {prescription.remarks && (
        <Card>
          <CardHeader title="Doctor's Remarks" />
          <p className="text-sm text-ink-600">{prescription.remarks}</p>
        </Card>
      )}

      <ConfirmDialog
        open={confirmingDelete}
        title="Delete this prescription?"
        description={`This will permanently remove prescription ${prescription.id} for ${prescription.patientName}. This action cannot be undone.`}
        confirmLabel="Delete Prescription"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setConfirmingDelete(false)}
      />
    </div>
  );
}

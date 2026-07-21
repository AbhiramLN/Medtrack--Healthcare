// src/features/prescriptions/PrescriptionsListPage.jsx
//
// Route: "/prescriptions" (see src/App.jsx). Mirrors
// PatientsListPage's thin-controller pattern: owns search/filter/
// pagination state and delete confirmation, delegates rendering to
// PrescriptionsToolbar / PrescriptionsTable.

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ClipboardPlus } from "lucide-react";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import PrescriptionsToolbar from "./components/PrescriptionsToolbar";
import PrescriptionsTable from "./components/PrescriptionsTable";
import { getPrescriptions, deletePrescription } from "./data/prescriptionsStore";
import { filterAndSortPrescriptions } from "./utils/prescriptionHelpers";
import { downloadPrescriptionPdf } from "./utils/generatePrescriptionPdf";

const PAGE_SIZE = 8;

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  doctorId: "",
  sortBy: "date-desc",
};

export default function PrescriptionsListPage() {
  const navigate = useNavigate();
  const [prescriptions, setPrescriptions] = useState(() => getPrescriptions());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filtered = useMemo(() => filterAndSortPrescriptions(prescriptions, filters), [prescriptions, filters]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const activeFilterCount = ["status", "doctorId"].filter((key) => filters[key]).length;

  function handleFilterChange(nextFilters) {
    setFilters(nextFilters);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  }

  async function handleDownload(rx) {
    try {
      await downloadPrescriptionPdf(rx);
      toast.success(`${rx.id} downloaded as PDF.`);
    } catch {
      toast.error("Couldn't generate the PDF. Please try again.");
    }
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    const updated = deletePrescription(pendingDelete.id);
    setPrescriptions(updated);
    setDeleting(false);
    setPendingDelete(null);
    toast.success(`Prescription ${pendingDelete.id} has been removed.`);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">Prescriptions</h1>
          <p className="mt-1 text-sm text-ink-400">
            {prescriptions.length} prescriptions — create, review, and download patient prescriptions.
          </p>
        </div>
        <Button variant="primary" icon={ClipboardPlus} onClick={() => navigate("/prescriptions/new")}>
          New Prescription
        </Button>
      </div>

      <PrescriptionsToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        activeFilterCount={activeFilterCount}
        onClearFilters={handleClearFilters}
      />

      <PrescriptionsTable
        prescriptions={paged}
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
        onView={(rx) => navigate(`/prescriptions/${rx.id}`)}
        onEdit={(rx) => navigate(`/prescriptions/${rx.id}/edit`)}
        onDelete={(rx) => setPendingDelete(rx)}
        onDownload={handleDownload}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this prescription?"
        description={
          pendingDelete
            ? `This will permanently remove prescription ${pendingDelete.id} for ${pendingDelete.patientName}. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Prescription"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

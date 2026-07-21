// src/features/patients/PatientsListPage.jsx
//
// Route: "/patients" (see src/App.jsx). Owns the list state (search,
// filters, pagination, delete confirmation) and delegates rendering
// to PatientsToolbar / PatientsTable so this file stays a thin
// controller rather than a monolith.

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Download, UserPlus } from "lucide-react";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import PatientsToolbar from "./components/PatientsToolbar";
import PatientsTable from "./components/PatientsTable";
import { getPatients, deletePatient } from "./data/patientsStore";
import { filterAndSortPatients } from "./utils/patientHelpers";

const PAGE_SIZE = 8;

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  gender: "",
  ageRange: "",
  sortBy: "name-asc",
};

export default function PatientsListPage() {
  const navigate = useNavigate();
  const [patients, setPatients] = useState(() => getPatients());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredPatients = useMemo(
    () => filterAndSortPatients(patients, filters),
    [patients, filters]
  );

  const totalPages = Math.max(1, Math.ceil(filteredPatients.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedPatients = filteredPatients.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const activeFilterCount = ["status", "gender", "ageRange"].filter((key) => filters[key]).length;

  function handleFilterChange(nextFilters) {
    setFilters(nextFilters);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  }

  function handleExport() {
    toast.info("Export is coming soon — this button is a UI preview for now.");
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    const updated = deletePatient(pendingDelete.id);
    setPatients(updated);
    setDeleting(false);
    setPendingDelete(null);
    toast.success(`${pendingDelete.name}'s record has been removed.`);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">Patients</h1>
          <p className="mt-1 text-sm text-ink-400">
            {patients.length} patient records — manage profiles, medical history, and care assignments.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={Download} onClick={handleExport}>
            Export
          </Button>
          <Button variant="primary" icon={UserPlus} onClick={() => navigate("/patients/new")}>
            Add Patient
          </Button>
        </div>
      </div>

      <PatientsToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        activeFilterCount={activeFilterCount}
        onClearFilters={handleClearFilters}
      />

      <PatientsTable
        patients={pagedPatients}
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={filteredPatients.length}
        pageSize={PAGE_SIZE}
        onPageChange={setCurrentPage}
        onView={(patient) => navigate(`/patients/${patient.id}`)}
        onEdit={(patient) => navigate(`/patients/${patient.id}/edit`)}
        onDelete={(patient) => setPendingDelete(patient)}
      />

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this patient record?"
        description={
          pendingDelete
            ? `This will permanently remove ${pendingDelete.name} (${pendingDelete.id}) from your patient records. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Patient"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

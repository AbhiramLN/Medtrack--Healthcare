// src/features/doctors/DoctorsListPage.jsx
//
// Route: "/doctors" (see src/App.jsx). Owns list state (search,
// filters, view mode, pagination, delete confirmation) and delegates
// rendering to DoctorsToolbar / DoctorsGrid / DoctorsTable.

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Download, UserPlus, LayoutGrid, Table2 } from "lucide-react";
import Button from "../../components/ui/Button";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import DoctorsToolbar from "./components/DoctorsToolbar";
import DoctorsGrid from "./components/DoctorsGrid";
import DoctorsTable from "./components/DoctorsTable";
import { getDoctors, deleteDoctor } from "./data/doctorsStore";
import { filterAndSortDoctors, uniqueOptionsFrom } from "./utils/doctorHelpers";

const PAGE_SIZE = 9;
const TABLE_PAGE_SIZE = 8;

const DEFAULT_FILTERS = {
  search: "",
  department: "",
  specialization: "",
  availability: "",
  experienceRange: "",
  sortBy: "name-asc",
};

export default function DoctorsListPage() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState(() => getDoctors());
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const departmentOptions = useMemo(() => uniqueOptionsFrom(doctors, "department"), [doctors]);
  const specializationOptions = useMemo(() => uniqueOptionsFrom(doctors, "specialization"), [doctors]);

  const filteredDoctors = useMemo(() => filterAndSortDoctors(doctors, filters), [doctors, filters]);

  const pageSize = viewMode === "grid" ? PAGE_SIZE : TABLE_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const pagedDoctors = filteredDoctors.slice((safePage - 1) * pageSize, safePage * pageSize);

  const activeFilterCount = ["department", "specialization", "availability", "experienceRange"].filter(
    (key) => filters[key]
  ).length;

  function handleFilterChange(nextFilters) {
    setFilters(nextFilters);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
  }

  function handleViewModeChange(mode) {
    setViewMode(mode);
    setCurrentPage(1);
  }

  function handleExport() {
    toast.info("Export is coming soon — this button is a UI preview for now.");
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    const updated = deleteDoctor(pendingDelete.id);
    setDoctors(updated);
    setDeleting(false);
    setPendingDelete(null);
    toast.success(`${pendingDelete.name}'s profile has been removed.`);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">Doctors</h1>
          <p className="mt-1 text-sm text-ink-400">
            {doctors.length} care providers — manage profiles, schedules, and department assignments.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={Download} onClick={handleExport}>
            Export
          </Button>
          <Button variant="primary" icon={UserPlus} onClick={() => navigate("/doctors/new")}>
            Add Doctor
          </Button>
        </div>
      </div>

      <DoctorsToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        activeFilterCount={activeFilterCount}
        onClearFilters={handleClearFilters}
        departmentOptions={departmentOptions}
        specializationOptions={specializationOptions}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-400">
          {filteredDoctors.length} {filteredDoctors.length === 1 ? "doctor" : "doctors"} found
        </p>
        <div className="inline-flex items-center gap-1 bg-ink-50 rounded-lg p-1">
          <Button
            variant={viewMode === "grid" ? "primary" : "ghost"}
            size="sm"
            icon={LayoutGrid}
            onClick={() => handleViewModeChange("grid")}
            aria-label="Grid view"
            className={viewMode === "grid" ? "" : "shadow-none"}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === "table" ? "primary" : "ghost"}
            size="sm"
            icon={Table2}
            onClick={() => handleViewModeChange("table")}
            aria-label="Table view"
            className={viewMode === "table" ? "" : "shadow-none"}
          >
            Table
          </Button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <DoctorsGrid
          doctors={pagedDoctors}
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={filteredDoctors.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onView={(doctor) => navigate(`/doctors/${doctor.id}`)}
          onEdit={(doctor) => navigate(`/doctors/${doctor.id}/edit`)}
          onDelete={(doctor) => setPendingDelete(doctor)}
        />
      ) : (
        <DoctorsTable
          doctors={pagedDoctors}
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={filteredDoctors.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onView={(doctor) => navigate(`/doctors/${doctor.id}`)}
          onEdit={(doctor) => navigate(`/doctors/${doctor.id}/edit`)}
          onDelete={(doctor) => setPendingDelete(doctor)}
        />
      )}

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this doctor profile?"
        description={
          pendingDelete
            ? `This will permanently remove ${pendingDelete.name} (${pendingDelete.id}) from your doctor roster. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Doctor"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}

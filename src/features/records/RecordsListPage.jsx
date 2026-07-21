// src/features/records/RecordsListPage.jsx
//
// Route: "/records" (see src/App.jsx). Replaces the ComingSoon
// placeholder that the Sidebar's "Records" item already pointed to.
// A searchable directory of every patient, entry point into each
// patient's Electronic Medical Record (see ../patients/EMRPage.jsx).

import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Search, ChevronRight } from "lucide-react";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Avatar from "../../components/ui/Avatar";
import EmptyState from "../../components/ui/EmptyState";
import { getPatients } from "../patients/data/patientsStore";
import { formatDate } from "../patients/utils/patientHelpers";

export default function RecordsListPage() {
  const navigate = useNavigate();
  const [patients] = useState(() => getPatients());
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return patients;
    return patients.filter(
      (patient) =>
        patient.name.toLowerCase().includes(term) ||
        patient.id.toLowerCase().includes(term) ||
        patient.assignedDoctor.toLowerCase().includes(term)
    );
  }, [patients, search]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Medical Records</h1>
        <p className="mt-1 text-sm text-ink-400">
          Search for a patient to view their Electronic Medical Record — vitals, history, notes, and visit timeline.
        </p>
      </div>

      <Card>
        <Input
          icon={Search}
          placeholder="Search by patient name, ID, or assigned doctor…"
          aria-label="Search medical records"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </Card>

      {filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No patients found" description="Try a different search term." />
      ) : (
        <Card padded={false} className="overflow-hidden divide-y divide-ink-100">
          {filtered.map((patient) => (
            <button
              key={patient.id}
              onClick={() => navigate(`/patients/${patient.id}/records`)}
              className="w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-canvas/70 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Avatar name={patient.name} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink-900 truncate">{patient.name}</p>
                  <p className="text-xs text-ink-400 font-mono">{patient.id}</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-6 text-sm text-ink-400 shrink-0">
                <span>{patient.assignedDoctor}</span>
                <span>Last visit {formatDate(patient.lastVisit)}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-ink-400 shrink-0" aria-hidden="true" />
            </button>
          ))}
        </Card>
      )}
    </div>
  );
}

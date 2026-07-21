import { Eye, Pencil, Trash2, Download, ClipboardList } from "lucide-react";
import Card from "../../../components/ui/Card";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";
import StatusBadge from "../../../components/ui/StatusBadge";
import EmptyState from "../../../components/ui/EmptyState";
import PrescriptionsPagination from "./PrescriptionsPagination";
import { STATUS_CONFIG, formatDate } from "../utils/prescriptionHelpers";

export default function PrescriptionsTable({
  prescriptions,
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onView,
  onEdit,
  onDelete,
  onDownload,
}) {
  if (totalItems === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="No prescriptions found"
        description="Try adjusting your search or filters, or create a new prescription."
      />
    );
  }

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-left bg-canvas/60">
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Patient</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Doctor</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Date</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Medicines</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide">Status</th>
              <th className="px-5 py-3 font-medium text-ink-400 text-xs uppercase tracking-wide text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {prescriptions.map((rx) => {
              const status = STATUS_CONFIG[rx.status] || STATUS_CONFIG.active;
              return (
                <tr
                  key={rx.id}
                  className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors"
                >
                  <td className="px-5 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <Avatar name={rx.patientName} size="sm" />
                      <div className="min-w-0">
                        <p className="font-medium text-ink-900 truncate">{rx.patientName}</p>
                        <p className="text-xs text-ink-400 font-mono truncate">{rx.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{rx.doctorName}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">{formatDate(rx.date)}</td>
                  <td className="px-5 py-3 text-ink-600 whitespace-nowrap">
                    {rx.medicines.length} medicine{rx.medicines.length === 1 ? "" : "s"}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <StatusBadge label={status.label} tone={status.tone} />
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        icon={Eye}
                        className="h-8 w-8 p-0"
                        onClick={() => onView(rx)}
                        aria-label={`View prescription ${rx.id}`}
                      />
                      <Button
                        variant="ghost"
                        icon={Pencil}
                        className="h-8 w-8 p-0"
                        onClick={() => onEdit(rx)}
                        aria-label={`Edit prescription ${rx.id}`}
                      />
                      <Button
                        variant="ghost"
                        icon={Download}
                        className="h-8 w-8 p-0"
                        onClick={() => onDownload(rx)}
                        aria-label={`Download prescription ${rx.id} as PDF`}
                      />
                      <Button
                        variant="ghost"
                        icon={Trash2}
                        className="h-8 w-8 p-0 text-coral-500 hover:bg-coral-50 hover:text-coral-600"
                        onClick={() => onDelete(rx)}
                        aria-label={`Delete prescription ${rx.id}`}
                      />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <PrescriptionsPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        pageSize={pageSize}
        onPageChange={onPageChange}
      />
    </Card>
  );
}

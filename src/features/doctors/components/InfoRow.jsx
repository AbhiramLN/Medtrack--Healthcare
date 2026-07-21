// src/features/doctors/components/InfoRow.jsx
//
// Consistent label/value presentation for the Doctor Profile cards.
// Mirrors patients/components/InfoRow.jsx; kept as a local copy so
// the Doctors module has no import dependency on Patients beyond the
// intentional read-only lookup in doctorPatientLinks.js.

export default function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-ink-100 last:border-0 last:pb-0 first:pt-0">
      {Icon && (
        <div className="h-8 w-8 rounded-lg bg-ink-50 flex items-center justify-center shrink-0 mt-0.5">
          <Icon className="h-4 w-4 text-ink-400" aria-hidden="true" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs text-ink-400">{label}</p>
        <p className="text-sm font-medium text-ink-900 mt-0.5 break-words">{value || "—"}</p>
      </div>
    </div>
  );
}

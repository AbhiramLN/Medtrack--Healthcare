import Card from "./Card";
import Button from "./Button";

/**
 * Reusable "nothing here yet" block. Mirrors the empty-state markup
 * already inlined in PatientsTable/DoctorsTable so newer modules
 * (Appointments, Prescriptions, Records) share one component instead
 * of copy-pasting the same div structure again.
 */
export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction, className }) {
  return (
    <Card className={`flex flex-col items-center justify-center text-center py-16 ${className || ""}`}>
      {Icon && (
        <div className="h-12 w-12 rounded-full bg-ink-50 flex items-center justify-center mb-4">
          <Icon className="h-5 w-5 text-ink-400" aria-hidden="true" />
        </div>
      )}
      <p className="text-ink-900 font-medium">{title}</p>
      {description && <p className="text-sm text-ink-400 mt-1 max-w-xs">{description}</p>}
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Card>
  );
}

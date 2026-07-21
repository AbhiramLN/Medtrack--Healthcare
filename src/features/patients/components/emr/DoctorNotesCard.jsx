import { useState } from "react";
import { StickyNote, Plus } from "lucide-react";
import Card, { CardHeader } from "../../../../components/ui/Card";
import Button from "../../../../components/ui/Button";
import Textarea from "../../../../components/ui/Textarea";
import { formatDate } from "../../utils/patientHelpers";
import { useAuthContext } from "../../../../hooks/AuthContext";

export default function DoctorNotesCard({ notes, onAddNote }) {
  const { user } = useAuthContext();
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");

  function handleSubmit() {
    if (!draft.trim()) return;
    onAddNote({ doctor: user?.name || "Care Team", note: draft.trim() });
    setDraft("");
    setAdding(false);
  }

  return (
    <Card>
      <CardHeader
        title="Doctor's Notes"
        subtitle="Chronological clinical notes"
        action={
          !adding && (
            <Button variant="ghost" size="sm" icon={Plus} onClick={() => setAdding(true)}>
              Add Note
            </Button>
          )
        }
      />

      {adding && (
        <div className="mb-4 space-y-2">
          <Textarea
            autoFocus
            placeholder="Write a clinical note…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => setAdding(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSubmit}>
              Save Note
            </Button>
          </div>
        </div>
      )}

      {notes?.length ? (
        <ul className="space-y-3">
          {notes.map((entry) => (
            <li key={entry.id} className="pl-3 border-l-2 border-pine-200">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-ink-900">{entry.doctor}</p>
                <span className="text-xs text-ink-400 whitespace-nowrap">{formatDate(entry.date)}</span>
              </div>
              <p className="text-sm text-ink-600 mt-1">{entry.note}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-ink-400 flex items-center gap-2">
          <StickyNote className="h-4 w-4" aria-hidden="true" /> No notes recorded yet.
        </p>
      )}
    </Card>
  );
}

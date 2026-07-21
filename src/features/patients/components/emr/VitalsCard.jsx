import { useState } from "react";
import { Pencil, Ruler, Weight, Droplet, Save, X } from "lucide-react";
import Card, { CardHeader } from "../../../../components/ui/Card";
import Button from "../../../../components/ui/Button";
import Input from "../../../../components/ui/Input";
import StatusBadge from "../../../../components/ui/StatusBadge";
import { calcBMI, bmiCategory } from "../../utils/emrHelpers";

export default function VitalsCard({ patient, emr, onSaveVitals }) {
  const [editing, setEditing] = useState(false);
  const [height, setHeight] = useState(emr.heightCm);
  const [weight, setWeight] = useState(emr.weightKg);

  const bmi = calcBMI(emr.heightCm, emr.weightKg);
  const category = bmiCategory(bmi);

  function handleSave() {
    onSaveVitals({ heightCm: Number(height), weightKg: Number(weight) });
    setEditing(false);
  }

  return (
    <Card>
      <CardHeader
        title="Vitals"
        subtitle="Height, weight, and blood group on file"
        action={
          !editing ? (
            <Button variant="ghost" size="sm" icon={Pencil} onClick={() => setEditing(true)}>
              Update
            </Button>
          ) : (
            <div className="flex gap-1.5">
              <Button variant="ghost" size="sm" icon={X} onClick={() => setEditing(false)} aria-label="Cancel" />
              <Button variant="primary" size="sm" icon={Save} onClick={handleSave}>
                Save
              </Button>
            </div>
          )
        }
      />

      {editing ? (
        <div className="grid grid-cols-2 gap-3">
          <Input label="Height (cm)" type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
          <Input label="Weight (kg)" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-pine-50 flex items-center justify-center shrink-0">
              <Ruler className="h-4 w-4 text-pine-600" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-ink-400">Height</p>
              <p className="text-sm font-medium text-ink-900">{emr.heightCm} cm</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-pine-50 flex items-center justify-center shrink-0">
              <Weight className="h-4 w-4 text-pine-600" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-ink-400">Weight</p>
              <p className="text-sm font-medium text-ink-900">{emr.weightKg} kg</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-amber-600">BMI</span>
            </div>
            <div>
              <p className="text-xs text-ink-400">Body Mass Index</p>
              <p className="text-sm font-medium text-ink-900">
                {bmi ?? "—"} <StatusBadge label={category.label} tone={category.tone} className="ml-1" />
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-coral-50 flex items-center justify-center shrink-0">
              <Droplet className="h-4 w-4 text-coral-600" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-ink-400">Blood Group</p>
              <p className="text-sm font-medium text-ink-900">{patient.bloodGroup}</p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

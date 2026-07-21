// src/features/patients/components/form/EmergencyInsuranceFields.jsx

import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";
import { RELATION_OPTIONS } from "../../utils/patientHelpers";

export default function EmergencyInsuranceFields({ form, errors, onNestedChange }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <Card>
        <CardHeader title="Emergency Contact" subtitle="Who to notify in an emergency" />
        <div className="space-y-4">
          <Input
            label="Contact Name"
            required
            value={form.emergencyContact.name}
            error={errors["emergencyContact.name"]}
            onChange={(event) => onNestedChange("emergencyContact", "name", event.target.value)}
          />
          <Select
            label="Relationship"
            placeholder="Select relationship"
            required
            value={form.emergencyContact.relation}
            error={errors["emergencyContact.relation"]}
            onChange={(event) => onNestedChange("emergencyContact", "relation", event.target.value)}
          >
            {RELATION_OPTIONS.map((relation) => (
              <option key={relation} value={relation}>
                {relation}
              </option>
            ))}
          </Select>
          <Input
            label="Phone Number"
            required
            placeholder="+91 98765 43210"
            value={form.emergencyContact.phone}
            error={errors["emergencyContact.phone"]}
            onChange={(event) => onNestedChange("emergencyContact", "phone", event.target.value)}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Insurance Details" subtitle="Coverage and policy information" />
        <div className="space-y-4">
          <Input
            label="Provider"
            value={form.insurance.provider}
            onChange={(event) => onNestedChange("insurance", "provider", event.target.value)}
          />
          <Input
            label="Policy Number"
            value={form.insurance.policyNumber}
            onChange={(event) => onNestedChange("insurance", "policyNumber", event.target.value)}
          />
          <Input
            label="Valid Till"
            type="date"
            value={form.insurance.validTill}
            onChange={(event) => onNestedChange("insurance", "validTill", event.target.value)}
          />
          <Input
            label="Coverage Amount"
            placeholder="₹5,00,000"
            value={form.insurance.coverage}
            onChange={(event) => onNestedChange("insurance", "coverage", event.target.value)}
          />
        </div>
      </Card>
    </div>
  );
}

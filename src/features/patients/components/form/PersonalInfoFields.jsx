// src/features/patients/components/form/PersonalInfoFields.jsx

import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";
import { BLOOD_GROUP_OPTIONS, GENDER_OPTIONS, MARITAL_STATUS_OPTIONS, calcAge } from "../../utils/patientHelpers";

export default function PersonalInfoFields({ form, errors, onChange }) {
  return (
    <Card>
      <CardHeader title="Personal Information" subtitle="Basic identity and demographic details" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          required
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
        />
        <Input
          label="Date of Birth"
          type="date"
          required
          value={form.dob}
          error={errors.dob}
          hint={form.dob ? `Age: ${calcAge(form.dob)} yrs` : undefined}
          onChange={(event) => onChange("dob", event.target.value)}
        />
        <Select
          label="Gender"
          placeholder="Select gender"
          required
          value={form.gender}
          error={errors.gender}
          onChange={(event) => onChange("gender", event.target.value)}
        >
          {GENDER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Select
          label="Blood Group"
          placeholder="Select blood group"
          required
          value={form.bloodGroup}
          error={errors.bloodGroup}
          onChange={(event) => onChange("bloodGroup", event.target.value)}
        >
          {BLOOD_GROUP_OPTIONS.map((group) => (
            <option key={group} value={group}>
              {group}
            </option>
          ))}
        </Select>
        <Select
          label="Marital Status"
          placeholder="Select marital status"
          value={form.maritalStatus}
          onChange={(event) => onChange("maritalStatus", event.target.value)}
        >
          {MARITAL_STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </Select>
        <Input
          label="Occupation"
          value={form.occupation}
          onChange={(event) => onChange("occupation", event.target.value)}
        />
      </div>
    </Card>
  );
}

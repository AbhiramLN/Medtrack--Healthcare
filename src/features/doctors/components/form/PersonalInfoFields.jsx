// src/features/doctors/components/form/PersonalInfoFields.jsx

import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";
import Select from "../../../../components/ui/Select";
import { GENDER_OPTIONS, calcAge } from "../../utils/doctorHelpers";

export default function PersonalInfoFields({ form, errors, onChange }) {
  return (
    <Card>
      <CardHeader title="Personal Information" subtitle="Basic identity details" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          required
          placeholder="Dr. Jane Doe"
          value={form.name}
          error={errors.name}
          onChange={(event) => onChange("name", event.target.value)}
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
        <Input
          label="Date of Birth"
          type="date"
          required
          value={form.dob}
          error={errors.dob}
          hint={form.dob ? `Age: ${calcAge(form.dob)} yrs` : undefined}
          onChange={(event) => onChange("dob", event.target.value)}
        />
        <Input
          label="Joined MedTrack On"
          type="date"
          value={form.joinedOn}
          onChange={(event) => onChange("joinedOn", event.target.value)}
        />
      </div>
    </Card>
  );
}

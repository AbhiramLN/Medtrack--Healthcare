// src/features/doctors/components/form/ContactInfoFields.jsx

import { Phone, Mail } from "lucide-react";
import Card, { CardHeader } from "../../../../components/ui/Card";
import Input from "../../../../components/ui/Input";

export default function ContactInfoFields({ form, errors, onChange }) {
  return (
    <Card>
      <CardHeader title="Contact Information" subtitle="How patients and staff can reach this doctor" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Phone Number"
          icon={Phone}
          required
          placeholder="+91 98765 43210"
          value={form.phone}
          error={errors.phone}
          onChange={(event) => onChange("phone", event.target.value)}
        />
        <Input
          label="Email Address"
          icon={Mail}
          type="email"
          required
          placeholder="doctor@medtrack.health"
          value={form.email}
          error={errors.email}
          onChange={(event) => onChange("email", event.target.value)}
        />
        <div className="sm:col-span-2">
          <Input
            label="Address"
            required
            value={form.address}
            error={errors.address}
            onChange={(event) => onChange("address", event.target.value)}
          />
        </div>
        <Input
          label="City"
          required
          value={form.city}
          error={errors.city}
          onChange={(event) => onChange("city", event.target.value)}
        />
        <Input
          label="State"
          required
          value={form.state}
          error={errors.state}
          onChange={(event) => onChange("state", event.target.value)}
        />
        <Input
          label="Pincode"
          value={form.pincode}
          error={errors.pincode}
          onChange={(event) => onChange("pincode", event.target.value)}
        />
      </div>
    </Card>
  );
}

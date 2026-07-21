import { useRef, useState } from "react";
import { Building2, Save, Upload } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import Input from "../../../components/ui/Input";
import Textarea from "../../../components/ui/Textarea";
import Button from "../../../components/ui/Button";
import { notify } from "../../../lib/toast";
import { getHospitalProfile, saveHospitalProfile } from "../data/settingsStore";

export default function HospitalProfileSection() {
  const [profile, setProfile] = useState(() => getHospitalProfile());
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef(null);

  function handleChange(field, value) {
    setProfile((prev) => ({ ...prev, [field]: value }));
  }

  function handleLogoPick(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify.error("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setProfile((prev) => ({ ...prev, logoUrl: reader.result }));
    reader.readAsDataURL(file);
  }

  function handleSave(event) {
    event.preventDefault();
    setSaving(true);
    saveHospitalProfile(profile);
    setSaving(false);
    notify.success("Hospital profile updated.");
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <Card>
        <CardHeader title="Hospital Identity" subtitle="Shown on prescriptions, reports, and exported documents" />
        <div className="flex items-center gap-4 mb-5">
          <div className="relative h-16 w-16 rounded-xl bg-pine-50 border border-ink-100 flex items-center justify-center overflow-hidden shrink-0">
            {profile.logoUrl ? (
              <img src={profile.logoUrl} alt="Hospital logo" className="h-full w-full object-cover" />
            ) : (
              <Building2 className="h-6 w-6 text-pine-500" aria-hidden="true" />
            )}
          </div>
          <div>
            <Button type="button" variant="secondary" size="sm" icon={Upload} onClick={() => fileInputRef.current?.click()}>
              Upload Logo
            </Button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleLogoPick} />
            <p className="text-xs text-ink-400 mt-1.5">PNG or SVG, square, at least 128×128px.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Hospital Name" value={profile.name} onChange={(e) => handleChange("name", e.target.value)} />
          <Input label="Tagline" value={profile.tagline} onChange={(e) => handleChange("tagline", e.target.value)} />
          <Input label="Phone" value={profile.phone} onChange={(e) => handleChange("phone", e.target.value)} />
          <Input label="Email" type="email" value={profile.email} onChange={(e) => handleChange("email", e.target.value)} />
          <Input label="Website" value={profile.website} onChange={(e) => handleChange("website", e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Opening Time" type="time" value={profile.openingTime} onChange={(e) => handleChange("openingTime", e.target.value)} />
            <Input label="Closing Time" type="time" value={profile.closingTime} onChange={(e) => handleChange("closingTime", e.target.value)} />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Address" subtitle="Used on official documents and the patient-facing footer" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Textarea label="Street Address" rows={2} value={profile.address} onChange={(e) => handleChange("address", e.target.value)} />
          </div>
          <Input label="City" value={profile.city} onChange={(e) => handleChange("city", e.target.value)} />
          <Input label="State" value={profile.state} onChange={(e) => handleChange("state", e.target.value)} />
          <Input label="Pincode" value={profile.pincode} onChange={(e) => handleChange("pincode", e.target.value)} />
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" icon={Save} loading={saving}>
          Save Hospital Profile
        </Button>
      </div>
    </form>
  );
}

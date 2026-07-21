// src/features/profile/ProfilePage.jsx
//
// Route: "/profile" (see src/App.jsx). Lets the signed-in user update
// their name/email, upload a profile picture (stored as a base64 data
// URL — there's no file backend), and change their password. Backed
// by useAuth's updateProfile()/changePassword() (see
// src/hooks/useAuth.js).

import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { Camera, Save, KeyRound, ShieldCheck } from "lucide-react";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Avatar from "../../components/ui/Avatar";
import StatusBadge from "../../components/ui/StatusBadge";
import { useAuthContext } from "../../hooks/AuthContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ProfilePage() {
  const { user, updateProfile, changePassword } = useAuthContext();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || "");
  const [profileErrors, setProfileErrors] = useState({});
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordErrors, setPasswordErrors] = useState({});
  const [changingPassword, setChangingPassword] = useState(false);

  function handleAvatarPick(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setAvatarUrl(reader.result);
    reader.readAsDataURL(file);
  }

  function handleSaveProfile(event) {
    event.preventDefault();
    const errors = {};
    if (!name.trim()) errors.name = "Full name is required.";
    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = "Enter a valid email address.";
    }
    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }
    setSavingProfile(true);
    updateProfile({ name: name.trim(), email: email.trim(), avatarUrl });
    setSavingProfile(false);
    toast.success("Profile updated successfully.");
  }

  async function handleChangePassword(event) {
    event.preventDefault();
    const errors = {};
    if (!currentPassword) errors.currentPassword = "Enter your current password.";
    if (!newPassword) errors.newPassword = "Enter a new password.";
    if (newPassword && newPassword.length < 6) errors.newPassword = "Must be at least 6 characters.";
    if (confirmPassword !== newPassword) errors.confirmPassword = "Passwords do not match.";
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }
    setChangingPassword(true);
    try {
      await changePassword({ currentPassword, newPassword });
      toast.success("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setPasswordErrors({});
    } catch (error) {
      setPasswordErrors({ currentPassword: error.message });
      toast.error(error.message);
    } finally {
      setChangingPassword(false);
    }
  }

  return (
    <div className="space-y-5 max-w-3xl">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">My Profile</h1>
        <p className="mt-1 text-sm text-ink-400">Manage your account details and security settings.</p>
      </div>

      <Card>
        <CardHeader title="Profile Photo" subtitle="Shown across the app in the sidebar and topbar" />
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar name={name || user?.name} src={avatarUrl} size="lg" className="h-16 w-16 text-lg" />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-pine-500 text-white flex items-center justify-center shadow-card hover:bg-pine-600 transition-colors"
              aria-label="Upload profile photo"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarPick}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-ink-900">{name || user?.name}</p>
            <StatusBadge label={user?.role || "Front Desk"} tone="pine" className="mt-1.5" />
          </div>
        </div>
      </Card>

      <form onSubmit={handleSaveProfile}>
        <Card>
          <CardHeader title="Account Details" subtitle="Your name and email address" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              required
              value={name}
              error={profileErrors.name}
              onChange={(event) => {
                setName(event.target.value);
                setProfileErrors((prev) => ({ ...prev, name: undefined }));
              }}
            />
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              error={profileErrors.email}
              onChange={(event) => {
                setEmail(event.target.value);
                setProfileErrors((prev) => ({ ...prev, email: undefined }));
              }}
            />
          </div>
          <div className="mt-5 flex justify-end">
            <Button type="submit" variant="primary" icon={Save} loading={savingProfile}>
              Save Changes
            </Button>
          </div>
        </Card>
      </form>

      <form onSubmit={handleChangePassword}>
        <Card>
          <CardHeader title="Change Password" subtitle="Choose a strong password you don't use elsewhere" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              label="Current Password"
              type="password"
              required
              value={currentPassword}
              error={passwordErrors.currentPassword}
              onChange={(event) => {
                setCurrentPassword(event.target.value);
                setPasswordErrors((prev) => ({ ...prev, currentPassword: undefined }));
              }}
            />
            <Input
              label="New Password"
              type="password"
              required
              value={newPassword}
              error={passwordErrors.newPassword}
              onChange={(event) => {
                setNewPassword(event.target.value);
                setPasswordErrors((prev) => ({ ...prev, newPassword: undefined }));
              }}
            />
            <Input
              label="Confirm New Password"
              type="password"
              required
              value={confirmPassword}
              error={passwordErrors.confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value);
                setPasswordErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }}
            />
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-ink-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Use at least 6 characters. This is a local demo — no email verification is sent.
          </div>
          <div className="mt-5 flex justify-end">
            <Button type="submit" variant="primary" icon={KeyRound} loading={changingPassword}>
              Update Password
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}

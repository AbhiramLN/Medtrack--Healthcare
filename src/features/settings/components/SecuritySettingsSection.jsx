import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, KeyRound, LogOut, MonitorSmartphone } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";
import ToggleSwitch from "../../../components/ui/ToggleSwitch";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import StatusBadge from "../../../components/ui/StatusBadge";
import { notify } from "../../../lib/toast";
import { getSecurityPrefs, saveSecurityPrefs } from "../data/settingsStore";
import { useAuthContext } from "../../../hooks/AuthContext";

export default function SecuritySettingsSection() {
  const navigate = useNavigate();
  const { logout } = useAuthContext();
  const [prefs, setPrefs] = useState(() => getSecurityPrefs());
  const [confirmingLogoutAll, setConfirmingLogoutAll] = useState(false);

  function handleToggle(key, value) {
    setPrefs(saveSecurityPrefs({ [key]: value }));
    notify.success("Security settings updated.");
  }

  function handleTimeoutChange(value) {
    setPrefs(saveSecurityPrefs({ sessionTimeoutMinutes: Number(value) }));
    notify.success("Session timeout updated.");
  }

  function handleLogoutAllDevices() {
    setConfirmingLogoutAll(false);
    notify.success("You've been logged out of all devices.");
    logout();
    navigate("/login");
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          title="Account Security"
          subtitle="Two-factor authentication and login protection"
          action={<ShieldCheck className="h-5 w-5 text-ink-300" aria-hidden="true" />}
        />
        <div className="divide-y divide-ink-100">
          <ToggleSwitch
            id="twoFactorEnabled"
            label="Two-factor authentication"
            description="Require a one-time code in addition to your password."
            checked={prefs.twoFactorEnabled}
            onChange={(value) => handleToggle("twoFactorEnabled", value)}
          />
          <ToggleSwitch
            id="loginAlerts"
            label="New sign-in alerts"
            description="Email me when my account is signed into from a new device."
            checked={prefs.loginAlerts}
            onChange={(value) => handleToggle("loginAlerts", value)}
          />
        </div>
        <div className="pt-3 mt-1 border-t border-ink-100">
          <label className="block text-sm font-medium text-ink-900 mb-1.5">Session timeout</label>
          <div className="max-w-xs">
            <Select value={String(prefs.sessionTimeoutMinutes)} onChange={(e) => handleTimeoutChange(e.target.value)}>
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="240">4 hours</option>
            </Select>
          </div>
          <p className="mt-1.5 text-xs text-ink-400">Automatically sign out after this period of inactivity.</p>
        </div>
      </Card>

      <Card>
        <CardHeader title="Password" subtitle="Update your password from your profile page" />
        <Button variant="secondary" icon={KeyRound} onClick={() => navigate("/profile")}>
          Change Password
        </Button>
      </Card>

      <Card>
        <CardHeader
          title="Active Sessions"
          subtitle="Where you're currently signed in"
          action={<MonitorSmartphone className="h-5 w-5 text-ink-300" aria-hidden="true" />}
        />
        <div className="flex items-center justify-between rounded-lg bg-canvas px-4 py-3">
          <div>
            <p className="text-sm font-medium text-ink-900">This device</p>
            <p className="text-xs text-ink-400 mt-0.5">Current session · Bengaluru, India</p>
          </div>
          <StatusBadge label="Active" tone="pine" live />
        </div>
        <Button
          variant="danger"
          icon={LogOut}
          className="mt-4"
          onClick={() => setConfirmingLogoutAll(true)}
        >
          Log Out of All Devices
        </Button>
      </Card>

      <ConfirmDialog
        open={confirmingLogoutAll}
        title="Log out of all devices?"
        description="You'll be signed out here and on every other device where you're currently logged in. You'll need to sign in again."
        confirmLabel="Log Out Everywhere"
        tone="danger"
        onConfirm={handleLogoutAllDevices}
        onCancel={() => setConfirmingLogoutAll(false)}
      />
    </div>
  );
}

// src/features/settings/SettingsPage.jsx
//
// Route: "/settings" (see src/App.jsx). Replaces the Sprint 1
// ComingSoon placeholder. Same tabbed-Card pattern as
// ../reports/ReportsPage.jsx for consistency between the two new
// modules in this sprint.

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, UserCircle, Palette, Bell, ShieldCheck, Users } from "lucide-react";
import Card from "../../components/ui/Card";
import HospitalProfileSection from "./components/HospitalProfileSection";
import UserProfileSection from "./components/UserProfileSection";
import ThemeSettingsSection from "./components/ThemeSettingsSection";
import NotificationSettingsSection from "./components/NotificationSettingsSection";
import SecuritySettingsSection from "./components/SecuritySettingsSection";
import UserManagementSection from "./components/UserManagementSection";

const TABS = [
  { id: "hospital", label: "Hospital Profile", icon: Building2, component: HospitalProfileSection },
  { id: "profile", label: "User Profile", icon: UserCircle, component: UserProfileSection },
  { id: "users", label: "User Management", icon: Users, component: UserManagementSection },
  { id: "theme", label: "Theme", icon: Palette, component: ThemeSettingsSection },
  { id: "notifications", label: "Notifications", icon: Bell, component: NotificationSettingsSection },
  { id: "security", label: "Security", icon: ShieldCheck, component: SecuritySettingsSection },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("hospital");
  const ActiveComponent = TABS.find((tab) => tab.id === activeTab)?.component;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900 dark:text-ink-50">Settings</h1>
        <p className="mt-1 text-sm text-ink-400 dark:text-ink-300">
          Manage hospital details, your account, appearance, and security preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-5 items-start">
        <Card padded={false} className="overflow-hidden lg:sticky lg:top-0">
          <nav aria-label="Settings sections" className="p-2">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                aria-current={activeTab === id ? "page" : undefined}
                className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-left transition-colors ${
                  activeTab === id ? "bg-pine-50 text-pine-700" : "text-ink-600 hover:bg-ink-50"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {label}
              </button>
            ))}
          </nav>
        </Card>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {ActiveComponent && <ActiveComponent />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

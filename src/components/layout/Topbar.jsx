// src/components/layout/Topbar.jsx
//
// Final sprint: added a compact Light/Dark/System toggle (see
// ../ui/ThemeToggle.jsx) and dark: chrome classes so the topbar
// itself participates in dark mode. Search + profile dropdown
// behavior unchanged from Sprint 5.

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Menu, ChevronDown, UserCircle, LogOut, Settings } from "lucide-react";
import Avatar from "../ui/Avatar";
import ThemeToggle from "../ui/ThemeToggle";
import GlobalSearch from "./GlobalSearch";

/**
 * Global top bar: search, theme toggle, notifications, and the
 * signed-in user. Kept intentionally sparse — clinical staff need
 * this to disappear into the background, not compete with patient
 * data for attention.
 */
export default function Topbar({ user, onLogout, onMenuClick }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-16 shrink-0 border-b border-ink-100 dark:border-white/10 bg-white dark:bg-ink-900 flex items-center gap-3 px-4 md:px-6 transition-colors">
      <button
        onClick={onMenuClick}
        className="md:hidden h-9 w-9 flex items-center justify-center rounded-lg text-ink-600 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-white/5"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <GlobalSearch />

      <ThemeToggle compact className="hidden sm:inline-flex" />

      <button
        className="relative h-9 w-9 flex items-center justify-center rounded-lg text-ink-600 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-white/5 transition-colors"
        aria-label="Notifications, 3 unread"
      >
        <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="absolute top-1.5 right-2 h-1.5 w-1.5 rounded-full bg-coral-500" aria-hidden="true" />
      </button>

      <div className="relative pl-2 border-l border-ink-100 dark:border-white/10" ref={menuRef}>
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 hover:bg-ink-50 dark:hover:bg-white/5 transition-colors"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
        >
          <Avatar name={user?.name || "Guest User"} size="sm" src={user?.avatarUrl} />
          <div className="hidden lg:block leading-tight text-left">
            <p className="text-sm font-medium text-ink-900 dark:text-ink-50">{user?.name || "Guest User"}</p>
            <p className="text-xs text-ink-400 dark:text-ink-300">{user?.role || "Front Desk"}</p>
          </div>
          <ChevronDown className="hidden lg:block h-3.5 w-3.5 text-ink-400 dark:text-ink-300" aria-hidden="true" />
        </button>

        {menuOpen && (
          <div
            role="menu"
            className="absolute right-0 mt-2 w-48 bg-white dark:bg-ink-800 rounded-xl border border-ink-100 dark:border-white/10 shadow-popover py-1.5 z-40"
          >
            <button
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                navigate("/profile");
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-ink-700 dark:text-ink-100 hover:bg-canvas/80 dark:hover:bg-white/5 transition-colors"
            >
              <UserCircle className="h-4 w-4 text-ink-400 dark:text-ink-300" aria-hidden="true" />
              My Profile
            </button>
            <button
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                navigate("/settings");
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-ink-700 dark:text-ink-100 hover:bg-canvas/80 dark:hover:bg-white/5 transition-colors"
            >
              <Settings className="h-4 w-4 text-ink-400 dark:text-ink-300" aria-hidden="true" />
              Settings
            </button>
            <div className="my-1 border-t border-ink-100 dark:border-white/10" />
            <button
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onLogout?.();
                navigate("/login");
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-coral-600 dark:text-coral-400 hover:bg-coral-50 dark:hover:bg-coral-500/10 transition-colors"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Log Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

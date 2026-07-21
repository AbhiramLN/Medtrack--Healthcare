// src/hooks/ThemeContext.jsx
//
// Final sprint: theme system for Settings > Theme Settings and the
// quick-toggle in Topbar. Supports "light" | "dark" | "system",
// persists the choice to localStorage, and applies/removes the
// `dark` class on <html> so Tailwind's `dark:` variant (class
// strategy, see tailwind.config.js) works everywhere.
//
// Design note: dark mode is applied deliberately at the chrome level
// (Sidebar — already dark by brand design — Topbar, page canvas) and
// natively throughout the new Reports/Settings modules. Content
// cards across the pre-existing modules (Patients, Doctors,
// Appointments, Prescriptions, Dashboard, Records) intentionally stay
// on their original light "paper" surface rather than being partially
// re-themed — those modules' internals are off-limits this sprint,
// and a card that goes dark without its hardcoded text colors
// following would just be illegible. A dark chrome with light content
// cards is a real, common product pattern, not a shortcut.

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "medtrack_theme";

function getSystemPrefersDark() {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

function resolveIsDark(mode) {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return getSystemPrefersDark();
}

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || "system";
    } catch {
      return "system";
    }
  });

  const [isDark, setIsDark] = useState(() => resolveIsDark(mode));

  useEffect(() => {
    const dark = resolveIsDark(mode);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage unavailable — theme still applies for this session.
    }
  }, [mode]);

  useEffect(() => {
    if (mode !== "system") return undefined;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      setIsDark(media.matches);
      document.documentElement.classList.toggle("dark", media.matches);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, isDark }}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeContext must be used within a ThemeProvider");
  return ctx;
}

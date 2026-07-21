import { useCallback, useEffect, useState } from "react";
import { verifyCredentials, getUserByEmail, updateUserByEmail } from "../features/settings/data/usersStore";

const STORAGE_KEY = "medtrack_session";

/**
 * useAuth centralizes session state so every component reads/writes
 * auth the same way. Persistence is LocalStorage today; once Spring
 * Boot + JWT is live, only the body of login()/logout() changes —
 * every consumer of this hook stays identical.
 *
 * User Management feature: login() now checks credentials against
 * ../features/settings/data/usersStore.js instead of a hardcoded
 * MOCK_DIRECTORY array — that store is a real (if localStorage-only)
 * user directory an Administrator can add to from
 * Settings → User Management, and any user they create can log in
 * immediately. updateProfile() and changePassword() write back to
 * that same store, so edits made on the Profile page are reflected
 * in the Settings → User Management list too.
 */
export function useAuth() {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setInitializing(false);
    }
  }, []);

  const login = useCallback(async ({ email, password }) => {
    // Simulated network latency so the loading state is honest to test.
    await new Promise((resolve) => setTimeout(resolve, 550));

    const match = verifyCredentials(email, password);

    if (!match) {
      throw new Error("Incorrect email or password. Please try again.");
    }

    const session = { name: match.name, email: match.email, role: match.role };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return session;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  /** Persists profile edits (name/email/avatarUrl) to the session AND the user directory, so Settings → User Management stays in sync. */
  const updateProfile = useCallback((patch) => {
    setUser((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      if (prev?.email) {
        updateUserByEmail(prev.email, { name: next.name, email: next.email });
      }
      return next;
    });
  }, []);

  /** Password change — validates the current password against the user directory, then persists the new one there. */
  const changePassword = useCallback(
    async ({ currentPassword, newPassword }) => {
      await new Promise((resolve) => setTimeout(resolve, 450));
      const directoryEntry = user?.email ? getUserByEmail(user.email) : null;
      if (!directoryEntry || directoryEntry.password !== currentPassword) {
        throw new Error("Current password is incorrect.");
      }
      if (!newPassword || newPassword.length < 6) {
        throw new Error("New password must be at least 6 characters.");
      }
      updateUserByEmail(user.email, { password: newPassword });
      return true;
    },
    [user]
  );

  return {
    user,
    initializing,
    login,
    logout,
    updateProfile,
    changePassword,
    isAuthenticated: !!user,
  };
}

// src/features/settings/data/usersStore.js
//
// New feature: User Management. This replaces useAuth.js's old
// hardcoded MOCK_DIRECTORY with a real, localStorage-backed store —
// so an Administrator can create additional users (Doctor / Front
// Desk / Administrator) from Settings, and they can immediately log
// in with those credentials. Mirrors the read/write shape of every
// other store in the app (patientsStore.js, doctorsStore.js, etc).
//
// Passwords are stored in plain text in localStorage, same as every
// other mock-data field in this app — this is a frontend-only demo
// with no backend; a real deployment would hash passwords server-side
// and never keep them in the browser at all.

const STORAGE_KEY = "medtrack_users";

export const ROLES = ["Administrator", "Doctor", "Front Desk"];

const DEFAULT_USERS = [
  {
    id: "USR-1001",
    name: "Admin User",
    email: "admin@medtrack.io",
    password: "admin123",
    role: "Administrator",
    createdAt: new Date().toISOString(),
  },
];

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function writeStorage(users) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Storage unavailable — fail silently, matching every other store.
  }
}

function seedStorage() {
  writeStorage(DEFAULT_USERS);
  return DEFAULT_USERS;
}

/** Returns every user, seeding localStorage with the one default Administrator on first run. */
export function getUsers() {
  const stored = readStorage();
  if (stored) return stored;
  return seedStorage();
}

export function getUserById(id) {
  return getUsers().find((u) => u.id === id) || null;
}

export function getUserByEmail(email) {
  const term = email.trim().toLowerCase();
  return getUsers().find((u) => u.email.toLowerCase() === term) || null;
}

/** Validates an email/password pair against the directory — used by useAuth's login(). */
export function verifyCredentials(email, password) {
  const user = getUserByEmail(email);
  if (!user || user.password !== password) return null;
  return user;
}

function generateUserId(users) {
  const numericIds = users
    .map((u) => parseInt(String(u.id).replace("USR-", ""), 10))
    .filter((num) => !Number.isNaN(num));
  const next = (numericIds.length ? Math.max(...numericIds) : 1000) + 1;
  return `USR-${next}`;
}

/** Adds a new user. Throws if the email is already taken (case-insensitive), matching every other module's form-level validation approach. */
export function addUser(data) {
  const users = getUsers();
  if (getUserByEmail(data.email)) {
    throw new Error("A user with this email already exists.");
  }
  const newUser = {
    ...data,
    id: generateUserId(users),
    createdAt: new Date().toISOString(),
  };
  writeStorage([newUser, ...users]);
  return newUser;
}

/** Updates a user by id. If email is being changed, checks the new email isn't already taken by someone else. */
export function updateUser(id, data) {
  const users = getUsers();
  if (data.email) {
    const clash = getUserByEmail(data.email);
    if (clash && clash.id !== id) {
      throw new Error("A user with this email already exists.");
    }
  }
  const updated = users.map((u) => (u.id === id ? { ...u, ...data, id } : u));
  writeStorage(updated);
  return updated.find((u) => u.id === id) || null;
}

/** Finds a user by email and applies a partial update — used by useAuth to keep the directory in sync with Profile page edits and password changes. */
export function updateUserByEmail(email, data) {
  const user = getUserByEmail(email);
  if (!user) return null;
  return updateUser(user.id, data);
}

/** Removes a user by id. Refuses to delete the last remaining Administrator, so the app can never lock itself out. */
export function deleteUser(id) {
  const users = getUsers();
  const target = users.find((u) => u.id === id);
  if (!target) return users;
  const remainingAdmins = users.filter((u) => u.role === "Administrator" && u.id !== id);
  if (target.role === "Administrator" && remainingAdmins.length === 0) {
    throw new Error("You can't delete the last remaining Administrator account.");
  }
  const updated = users.filter((u) => u.id !== id);
  writeStorage(updated);
  return updated;
}

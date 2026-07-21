// src/features/settings/components/UserManagementSection.jsx
//
// New feature: lets the signed-in Administrator create additional
// user accounts (previously the app only shipped with one hardcoded
// Administrator login and no way to add more). Backed by
// ../data/usersStore.js, which is also what useAuth.js's login() now
// checks against — so any user created here can sign in immediately.

import { useState } from "react";
import { UserPlus, Pencil, Trash2, Users as UsersIcon, ShieldAlert } from "lucide-react";
import Card, { CardHeader } from "../../../components/ui/Card";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Avatar from "../../../components/ui/Avatar";
import StatusBadge from "../../../components/ui/StatusBadge";
import Modal from "../../../components/ui/Modal";
import ConfirmDialog from "../../../components/ui/ConfirmDialog";
import EmptyState from "../../../components/ui/EmptyState";
import { notify } from "../../../lib/toast";
import { useAuthContext } from "../../../hooks/AuthContext";
import { getUsers, addUser, updateUser, deleteUser, ROLES } from "../data/usersStore";

const ROLE_TONE = { Administrator: "pine", Doctor: "amber", "Front Desk": "neutral" };

function emptyForm() {
  return { name: "", email: "", password: "", role: "Front Desk" };
}

function UserForm({ mode, initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (mode === "add" && !form.password) next.password = "Set a temporary password.";
    else if (form.password && form.password.length < 6) next.password = "Must be at least 6 characters.";
    if (!form.role) next.role = "Select a role.";
    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(form);
    } catch (error) {
      setErrors({ email: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Input
        label="Full Name"
        required
        value={form.name}
        error={errors.name}
        onChange={(e) => handleChange("name", e.target.value)}
      />
      <Input
        label="Email Address"
        type="email"
        required
        value={form.email}
        error={errors.email}
        onChange={(e) => handleChange("email", e.target.value)}
      />
      <Input
        label={mode === "edit" ? "New Password" : "Temporary Password"}
        type="password"
        required={mode === "add"}
        placeholder={mode === "edit" ? "Leave blank to keep current password" : undefined}
        hint={mode === "edit" ? "Only fill this in to reset the user's password." : "The user can change this later from their own Profile page."}
        value={form.password}
        error={errors.password}
        onChange={(e) => handleChange("password", e.target.value)}
      />
      <Select
        label="Role"
        required
        value={form.role}
        error={errors.role}
        onChange={(e) => handleChange("role", e.target.value)}
      >
        {ROLES.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </Select>

      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={submitting}>
          {mode === "edit" ? "Save Changes" : "Create User"}
        </Button>
      </div>
    </form>
  );
}

export default function UserManagementSection() {
  const { user: currentUser } = useAuthContext();
  const [users, setUsers] = useState(() => getUsers());
  const [modalMode, setModalMode] = useState(null); // "add" | "edit"
  const [activeUser, setActiveUser] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  function openAddModal() {
    setActiveUser(null);
    setModalMode("add");
  }

  function openEditModal(targetUser) {
    setActiveUser(targetUser);
    setModalMode("edit");
  }

  function closeModal() {
    setModalMode(null);
    setActiveUser(null);
  }

  async function handleSubmit(form) {
    if (modalMode === "add") {
      const created = addUser({ name: form.name.trim(), email: form.email.trim(), password: form.password, role: form.role });
      setUsers(getUsers());
      notify.success(`${created.name} can now sign in as ${created.role}.`);
    } else {
      const patch = { name: form.name.trim(), email: form.email.trim(), role: form.role };
      if (form.password) patch.password = form.password;
      updateUser(activeUser.id, patch);
      setUsers(getUsers());
      notify.success("User account updated.");
    }
    closeModal();
  }

  function handleConfirmDelete() {
    if (!pendingDelete) return;
    setDeleting(true);
    try {
      const updated = deleteUser(pendingDelete.id);
      setUsers(updated);
      notify.success(`${pendingDelete.name}'s account has been removed.`);
      setPendingDelete(null);
    } catch (error) {
      notify.error(error.message);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="p-5 pb-0">
        <CardHeader
          title="User Management"
          subtitle="Create and manage sign-in accounts for your staff"
          action={
            <Button variant="primary" size="sm" icon={UserPlus} onClick={openAddModal}>
              Add User
            </Button>
          }
        />
      </div>

      {users.length === 0 ? (
        <div className="p-5">
          <EmptyState icon={UsersIcon} title="No users yet" description="Add your first staff account to get started." />
        </div>
      ) : (
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-ink-100 text-left">
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">User</th>
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Role</th>
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide">Added</th>
                <th className="px-5 py-2.5 font-medium text-ink-400 text-xs uppercase tracking-wide text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = u.email === currentUser?.email;
                return (
                  <tr key={u.id} className="border-b border-ink-100 last:border-0 hover:bg-canvas/70 transition-colors">
                    <td className="px-5 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <Avatar name={u.name} size="sm" />
                        <div className="min-w-0">
                          <p className="font-medium text-ink-900 truncate">
                            {u.name} {isSelf && <span className="text-ink-400 font-normal">(you)</span>}
                          </p>
                          <p className="text-xs text-ink-400 truncate">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap">
                      <StatusBadge label={u.role} tone={ROLE_TONE[u.role] || "neutral"} />
                    </td>
                    <td className="px-5 py-3 text-ink-400 whitespace-nowrap">
                      {new Date(u.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          icon={Pencil}
                          className="h-8 w-8 p-0"
                          onClick={() => openEditModal(u)}
                          aria-label={`Edit ${u.name}`}
                        />
                        <Button
                          variant="ghost"
                          icon={Trash2}
                          className="h-8 w-8 p-0 text-coral-500 hover:bg-coral-50 hover:text-coral-600"
                          disabled={isSelf}
                          title={isSelf ? "You can't delete your own account while signed in" : undefined}
                          onClick={() => setPendingDelete(u)}
                          aria-label={`Delete ${u.name}`}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-start gap-2 px-5 py-3.5 border-t border-ink-100 text-xs text-ink-400">
        <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
        New users can sign in immediately with the email and password set here. They can change their own
        password later from their Profile page.
      </div>

      <Modal
        open={modalMode === "add" || modalMode === "edit"}
        onClose={closeModal}
        title={modalMode === "edit" ? "Edit User" : "Add User"}
        subtitle={modalMode === "edit" ? activeUser?.email : "Create a new sign-in account"}
      >
        <UserForm
          mode={modalMode}
          initialData={
            modalMode === "edit" && activeUser
              ? { name: activeUser.name, email: activeUser.email, password: "", role: activeUser.role }
              : emptyForm()
          }
          onSubmit={handleSubmit}
          onCancel={closeModal}
        />
      </Modal>

      <ConfirmDialog
        open={!!pendingDelete}
        title="Delete this user?"
        description={
          pendingDelete
            ? `This will permanently remove ${pendingDelete.name}'s account (${pendingDelete.email}). They won't be able to sign in anymore.`
            : ""
        }
        confirmLabel="Delete User"
        tone="danger"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </Card>
  );
}

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Mail, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuthContext } from "../../hooks/AuthContext";

const DEMO_ACCOUNTS = [
  { role: "Administrator", email: "admin@medtrack.io", password: "admin123" },
];

export default function LoginPage() {
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const next = {};
    if (!form.email.trim()) next.email = "Enter your work email.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.password) next.password = "Enter your password.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const session = await login(form);
      toast.success(`Welcome back, ${session.name.split(" ")[0]}.`);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  function fillDemo(account) {
    setForm({ email: account.email, password: account.password });
    setErrors({});
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-canvas">
      {/* Left: brand / context panel */}
      <div className="hidden lg:flex flex-col justify-between bg-ink-900 text-white p-10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full border border-white" />
          <div className="absolute top-40 -right-10 h-64 w-64 rounded-full border border-white" />
        </div>

        <div className="flex items-center gap-2.5 relative">
          <div className="h-9 w-9 rounded-lg bg-pine-500 flex items-center justify-center">
            <Activity className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <span className="font-display font-semibold text-lg tracking-tight">MedTrack</span>
        </div>

        <div className="relative max-w-md">
          <p className="text-2xl font-display font-semibold leading-snug">
            One system for scheduling, records, and care coordination.
          </p>
          <p className="mt-4 text-ink-200 text-sm leading-relaxed">
            Built for front desks, doctors, and administrators who need patient
            status, appointments, and history in the same place — without
            switching tools mid-shift.
          </p>
          <div className="mt-8 flex items-center gap-2 text-sm text-pine-300">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Role-based access keeps every record visible only to the right staff.
          </div>
        </div>

        <p className="relative text-xs text-ink-400">© 2026 MedTrack. Internal clinic use only.</p>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="h-8 w-8 rounded-lg bg-pine-500 flex items-center justify-center">
              <Activity className="h-4.5 w-4.5 text-white" aria-hidden="true" />
            </div>
            <span className="font-display font-semibold text-ink-900 text-lg">MedTrack</span>
          </div>

          <h1 className="text-2xl font-semibold">Sign in to your workspace</h1>
          <p className="mt-1.5 text-sm text-ink-400">
            Enter your clinic credentials to continue.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
            {errors.form && (
              <div
                role="alert"
                className="rounded-lg bg-coral-50 border border-coral-100 text-coral-600 text-sm px-3.5 py-2.5"
              >
                {errors.form}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              icon={Mail}
              placeholder="you@clinic.com"
              autoComplete="username"
              required
              value={form.email}
              error={errors.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                icon={Lock}
                placeholder="••••••••"
                autoComplete="current-password"
                required
                value={form.password}
                error={errors.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-[34px] text-ink-400 hover:text-ink-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-ink-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-ink-200 text-pine-500 focus:ring-pine-500/30"
                />
                Keep me signed in
              </label>
              <button type="button" className="text-pine-600 hover:text-pine-700 font-medium">
                Forgot password?
              </button>
            </div>

            <Button type="submit" className="w-full" loading={submitting}>
              Sign in
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-ink-100">
            <p className="text-xs font-medium text-ink-400 mb-2.5 uppercase tracking-wide">
              Demo accounts
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  key={account.role}
                  type="button"
                  onClick={() => fillDemo(account)}
                  className="text-xs rounded-lg border border-ink-100 py-2 px-2 text-ink-600 hover:border-pine-500 hover:text-pine-600 hover:bg-pine-50 transition-colors"
                >
                  {account.role}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

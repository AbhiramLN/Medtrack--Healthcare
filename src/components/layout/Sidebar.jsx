import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarClock,
  Users,
  Stethoscope,
  FileText,
  ClipboardList,
  BarChart3,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  Activity,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/cn";

// Sprint 5: each item carries a `roles` allowlist so the nav can be
// filtered per signed-in role (see filterNavByRole below) without
// touching the render logic. Omitting `roles` means "visible to
// everyone" — Dashboard, Appointments, and Patients stay universal.
// Final sprint: added Reports (Administrator/Doctor).
const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/appointments", label: "Appointments", icon: CalendarClock },
  { to: "/patients", label: "Patients", icon: Users },
  { to: "/doctors", label: "Doctors", icon: Stethoscope, roles: ["Administrator", "Front Desk"] },
  { to: "/records", label: "Records", icon: FileText },
  { to: "/prescriptions", label: "Prescriptions", icon: ClipboardList, roles: ["Administrator", "Doctor"] },
  { to: "/reports", label: "Reports", icon: BarChart3, roles: ["Administrator", "Doctor"] },
];

function filterNavByRole(items, role) {
  return items.filter((item) => !item.roles || item.roles.includes(role));
}

function NavList({ items, onNavigate }) {
  return (
    <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Primary">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive ? "bg-pine-500/15 text-white" : "text-ink-200 hover:bg-white/5 hover:text-white"
            )
          }
        >
          {({ isActive }) => (
            <>
              <Icon className={cn("h-[18px] w-[18px] shrink-0", isActive && "text-pine-300")} aria-hidden="true" />
              <span className="truncate">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

/**
 * Persistent primary navigation. Desktop: collapses to icon-only on
 * demand. Mobile (< md): renders as a slide-over drawer instead,
 * controlled by `mobileOpen`/`onCloseMobile` (final sprint —
 * previously the Topbar's menu button had nothing to open).
 */
export default function Sidebar({ role, mobileOpen = false, onCloseMobile }) {
  const [collapsed, setCollapsed] = useState(false);
  const navItems = filterNavByRole(NAV_ITEMS, role);

  const footer = (collapsedFooter, isMobileVariant) => (
    <div className="px-3 py-3 border-t border-white/10 space-y-1 shrink-0">
      <NavLink
        to="/settings"
        onClick={onCloseMobile}
        className={({ isActive }) =>
          cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            isActive ? "bg-pine-500/15 text-white" : "text-ink-200 hover:bg-white/5 hover:text-white"
          )
        }
      >
        <Settings className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
        {!collapsedFooter && <span>Settings</span>}
      </NavLink>
      {!isMobileVariant && (
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-200 hover:bg-white/5 hover:text-white transition-colors w-full"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronsRight className="h-[18px] w-[18px]" aria-hidden="true" />
          ) : (
            <>
              <ChevronsLeft className="h-[18px] w-[18px]" aria-hidden="true" />
              <span>Collapse</span>
            </>
          )}
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col shrink-0 bg-ink-900 text-ink-100 transition-all duration-200",
          collapsed ? "w-[72px]" : "w-64"
        )}
      >
        <div className="h-16 flex items-center gap-2 px-4 border-b border-white/10 shrink-0">
          <div className="h-8 w-8 rounded-lg bg-pine-500 flex items-center justify-center shrink-0">
            <Activity className="h-4.5 w-4.5 text-white" aria-hidden="true" />
          </div>
          {!collapsed && (
            <span className="font-display font-semibold text-white tracking-tight">MedTrack</span>
          )}
        </div>
        {collapsed ? (
          <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Primary">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                title={label}
                className={({ isActive }) =>
                  cn(
                    "flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive ? "bg-pine-500/15 text-white" : "text-ink-200 hover:bg-white/5 hover:text-white"
                  )
                }
              >
                {({ isActive }) => (
                  <Icon className={cn("h-[18px] w-[18px] shrink-0", isActive && "text-pine-300")} aria-hidden="true" />
                )}
              </NavLink>
            ))}
          </nav>
        ) : (
          <NavList items={navItems} />
        )}
        {footer(collapsed, false)}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="md:hidden fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={onCloseMobile}
              aria-hidden="true"
            />
            <motion.aside
              className="md:hidden fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-ink-900 text-ink-100 shadow-popover"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div className="h-16 flex items-center justify-between gap-2 px-4 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-pine-500 flex items-center justify-center shrink-0">
                    <Activity className="h-4.5 w-4.5 text-white" aria-hidden="true" />
                  </div>
                  <span className="font-display font-semibold text-white tracking-tight">MedTrack</span>
                </div>
                <button
                  onClick={onCloseMobile}
                  className="h-8 w-8 flex items-center justify-center rounded-lg text-ink-200 hover:bg-white/10"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <NavList items={navItems} onNavigate={onCloseMobile} />
              {footer(false, true)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

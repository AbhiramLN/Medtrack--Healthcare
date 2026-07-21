import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import ErrorBoundary from "../ErrorBoundary";

/**
 * The authenticated app frame: sidebar + topbar + a page canvas
 * that cross-fades between routes. Every feature page renders
 * inside this shell via <Outlet />, so navigation chrome is
 * defined once, not re-implemented per page.
 *
 * Final sprint: the mobile menu button in Topbar now actually opens
 * something (a Sidebar drawer, see ./Sidebar.jsx); each route's
 * content is wrapped in an ErrorBoundary so one page crashing
 * doesn't take down the whole shell; a "Skip to content" link
 * improves keyboard/screen-reader navigation.
 */
export default function AppShell({ user, onLogout }) {
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="h-screen flex bg-canvas dark:bg-ink-950 overflow-hidden">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Sidebar role={user?.role} mobileOpen={mobileNavOpen} onCloseMobile={() => setMobileNavOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar user={user} onLogout={onLogout} onMenuClick={() => setMobileNavOpen(true)} />
        <main id="main-content" className="flex-1 overflow-y-auto scrollbar-thin">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="p-4 md:p-6 max-w-[1400px] mx-auto"
            >
              <ErrorBoundary>
                <Outlet />
              </ErrorBoundary>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

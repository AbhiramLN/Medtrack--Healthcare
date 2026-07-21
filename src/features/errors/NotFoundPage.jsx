// src/features/errors/NotFoundPage.jsx
//
// Route: "*" (catch-all, see src/App.jsx). Standalone — deliberately
// not rendered inside AppShell, since a mistyped URL could happen
// whether or not the visitor is signed in.

import { useNavigate } from "react-router-dom";
import { Compass, ArrowLeft } from "lucide-react";
import Button from "../../components/ui/Button";
import { useAuthContext } from "../../hooks/AuthContext";

export default function NotFoundPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthContext();

  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas dark:bg-ink-950 px-4">
      <div className="max-w-md w-full text-center">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-pine-50 dark:bg-pine-500/10 flex items-center justify-center mb-5">
          <Compass className="h-6 w-6 text-pine-600 dark:text-pine-300" aria-hidden="true" />
        </div>
        <p className="font-mono text-4xl font-semibold text-ink-200 dark:text-ink-600 tracking-tight">404</p>
        <h1 className="mt-2 text-xl font-semibold text-ink-900 dark:text-ink-50 font-display">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-ink-400 dark:text-ink-200">
          The page you're looking for doesn't exist or may have moved.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate(-1)}>
            Go Back
          </Button>
          <Button variant="primary" onClick={() => navigate(isAuthenticated ? "/" : "/login")}>
            {isAuthenticated ? "Go to Dashboard" : "Go to Login"}
          </Button>
        </div>
      </div>
    </div>
  );
}

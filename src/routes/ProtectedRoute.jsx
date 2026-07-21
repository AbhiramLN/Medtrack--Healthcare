import { Navigate, useLocation } from "react-router-dom";
import { useAuthContext } from "../hooks/AuthContext";

/**
 * Gates authenticated routes. Remembers the page the user was headed
 * to so login can redirect them straight back after signing in,
 * instead of always dropping them on the dashboard.
 */
export default function ProtectedRoute({ children }) {
  const { isAuthenticated, initializing } = useAuthContext();
  const location = useLocation();

  if (initializing) {
    return (
      <div className="h-screen flex items-center justify-center bg-canvas">
        <div className="h-8 w-8 rounded-full border-2 border-pine-200 border-t-pine-500 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

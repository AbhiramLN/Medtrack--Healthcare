// src/components/ErrorBoundary.jsx
//
// Final sprint: wraps the routed app (see App.jsx) so an unexpected
// render error in any single page shows a friendly recovery screen
// instead of a blank white page. Must be a class component — React
// error boundaries have no hook equivalent.

import { Component } from "react";
import { AlertOctagon, RotateCcw, Home } from "lucide-react";
import Button from "./ui/Button";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In a real deployment this would forward to an error-tracking
    // service (Sentry, etc). For now, keep it visible in the console
    // so it isn't silently swallowed during development.
    console.error("MedTrack render error:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas dark:bg-ink-950 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-coral-50 dark:bg-coral-500/10 flex items-center justify-center mb-5">
            <AlertOctagon className="h-6 w-6 text-coral-600 dark:text-coral-400" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-semibold text-ink-900 dark:text-ink-50 font-display">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-ink-400 dark:text-ink-200">
            An unexpected error occurred while rendering this page. Your data hasn't been affected —
            try reloading, or head back to the dashboard.
          </p>
          {this.state.error?.message && (
            <p className="mt-3 text-xs font-mono text-ink-400 dark:text-ink-300 bg-ink-50 dark:bg-white/5 rounded-lg px-3 py-2 break-words">
              {this.state.error.message}
            </p>
          )}
          <div className="mt-6 flex items-center justify-center gap-3">
            <Button variant="secondary" icon={Home} onClick={() => { this.handleReset(); window.location.assign("/"); }}>
              Go to Dashboard
            </Button>
            <Button variant="primary" icon={RotateCcw} onClick={() => window.location.reload()}>
              Reload Page
            </Button>
          </div>
        </div>
      </div>
    );
  }
}

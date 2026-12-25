import { Component, type ErrorInfo, type ReactNode } from "react";
import { Compass } from "lucide-react";

export default class ErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(
      "Traveluxe could not render this view.",
      error,
      info.componentStack,
    );
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="not-found">
        <div className="container">
          <Compass size={60} strokeWidth={1} />
          <p className="eyebrow">A little pause in the journey</p>
          <h1>Let's find our way back.</h1>
          <p>
            This view could not load. Reload to try again. If local demo data
            has become damaged, you can reset it below. A reset permanently
            removes locally saved trips, favorites, and preferences.
          </p>
          <div className="centered-action">
            <button
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
            <button
              className="btn btn-outline"
              onClick={() => {
                if (
                  window.confirm(
                    "Delete all Traveluxe data in this browser, including saved trips and favorites?",
                  )
                ) {
                  Object.keys(localStorage)
                    .filter((key) => key.startsWith("traveluxe-"))
                    .forEach((key) => localStorage.removeItem(key));
                  window.location.assign("/");
                }
              }}
            >
              Reset Local Demo Data
            </button>
          </div>
        </div>
      </main>
    );
  }
}

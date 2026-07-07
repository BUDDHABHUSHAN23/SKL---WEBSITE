import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props { children: ReactNode }
interface State { hasError: boolean; message: string }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(err: unknown): State {
    return { hasError: true, message: err instanceof Error ? err.message : "Something went wrong." };
  }

  componentDidCatch(err: unknown, info: ErrorInfo) {
    // Surface to devtools; nothing here in production so we don't leak stack traces to visitors.
    if (import.meta.env.DEV) console.error("ErrorBoundary caught:", err, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 24px", background: "#FAFAFB" }}>
        <div style={{ maxWidth: 480, textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(26,26,46,0.55)", marginBottom: 12 }}>
            Something went wrong
          </div>
          <h1 style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 900, letterSpacing: "-1.2px", color: "#1A1A2E", marginBottom: 14, lineHeight: 1.15 }}>
            We hit a small snag.
          </h1>
          <p style={{ fontSize: 15, color: "#4A5568", lineHeight: 1.7, marginBottom: 24 }}>
            The page couldn&rsquo;t load. Refresh the page, and if it keeps happening, please let us know at
            <a href="mailto:logistikssk@gmail.com" style={{ color: "#29488C" }}> logistikssk@gmail.com</a> or
            <a href="tel:+919819121717" style={{ color: "#29488C" }}> +91 98191 21717</a>.
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-primary"
              style={{ fontSize: 14, padding: "12px 24px" }}
            >
              Reload page
            </button>
            <a href="/" className="btn-glass" style={{ fontSize: 14, padding: "12px 22px", textDecoration: "none" }}>
              Go home
            </a>
          </div>
        </div>
      </div>
    );
  }
}

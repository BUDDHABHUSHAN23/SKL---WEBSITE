import { Link } from "wouter";
import { ArrowRight, MapPin } from "lucide-react";

const NAVY = "#1A1A2E";
const TEAL = "#32B392";
const BODY = "#4A5568";
const MUTED = "rgba(26,26,46,0.55)";

export default function NotFound() {
  return (
    <div style={{ minHeight: "calc(100vh - 200px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 40px" }}>
      <div style={{ maxWidth: 520, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 64, height: 64, borderRadius: 20, background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.25)", marginBottom: 24 }}>
          <MapPin size={26} color={TEAL} />
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: MUTED, marginBottom: 12 }}>
          Wrong turn · 404
        </div>

        <h1 style={{ fontSize: "clamp(28px,3.5vw,44px)", fontWeight: 900, letterSpacing: "-1.5px", color: NAVY, marginBottom: 14, lineHeight: 1.1 }}>
          This page isn't on the route.
        </h1>

        <p style={{ fontSize: 16, color: BODY, lineHeight: 1.7, marginBottom: 32 }}>
          The link you followed might be broken or the page may have moved. Try one of the destinations below.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ fontSize: 14, padding: "12px 24px" }}>
              Go home <ArrowRight size={14} />
            </button>
          </Link>
          <Link href="/track" style={{ textDecoration: "none" }}>
            <button className="btn-glass" style={{ fontSize: 14, padding: "12px 22px" }}>
              Track a shipment
            </button>
          </Link>
          <Link href="/contact" style={{ textDecoration: "none" }}>
            <button className="btn-glass" style={{ fontSize: 14, padding: "12px 22px" }}>
              Contact us
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

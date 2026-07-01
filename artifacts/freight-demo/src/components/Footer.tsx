import { Link } from "wouter";
import { Twitter, Linkedin, Mail, Phone } from "lucide-react";

const NAVY = "#1A1A2E";
const TEAL = "#32B392";
const MID = "rgba(26,26,46,0.45)";
const LOW = "rgba(26,26,46,0.3)";

export function Footer() {
  return (
    <footer style={{
      marginTop: 0,
      borderTop: "1px solid rgba(0,0,0,0.07)",
      background: "#fff",
      position: "relative",
      zIndex: 10,
      paddingTop: 64,
      paddingBottom: 36,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2.2fr 1fr 1fr 1.2fr", gap: 48, marginBottom: 52 }}>

          {/* Brand */}
          <div>
            <Link href="/" style={{ display: "inline-block", textDecoration: "none", marginBottom: 18 }}>
              <img src="/bt-logo.png" alt="B&T Global Internationals" style={{ height: 42, width: "auto", objectFit: "contain" }} />
            </Link>
            <p style={{ fontSize: 14, lineHeight: 1.72, color: MID, maxWidth: 300, marginBottom: 22 }}>
              Building Trust Beyond Borders — India's trusted partner for full-truckload logistics, cold chain, and express freight across 800+ cities.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 34, height: 34, borderRadius: "50%", border: "1px solid rgba(0,0,0,0.09)", background: "#FAFAFA", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", transition: "all 0.2s ease", color: MID }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = TEAL; el.style.background = "#F0FBF7"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "rgba(0,0,0,0.09)"; el.style.background = "#FAFAFA"; }}>
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: LOW, marginBottom: 18 }}>Platform</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
              {[["Services", "/services"], ["Track Shipment", "/track"], ["Get a Quote", "/quote"], ["Carrier Portal", "#"]].map(([label, to]) => (
                <li key={label}>
                  <Link href={to} style={{ fontSize: 13.5, color: MID, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = NAVY; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = MID; }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: LOW, marginBottom: 18 }}>Company</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 11 }}>
              {[["About Us", "/about"], ["Contact", "/contact"], ["Careers", "#"], ["Privacy Policy", "#"]].map(([label, to]) => (
                <li key={label}>
                  <Link href={to} style={{ fontSize: 13.5, color: MID, textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = NAVY; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = MID; }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: LOW, marginBottom: 18 }}>Get in Touch</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="tel:+911800374848" style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: MID, textDecoration: "none" }}>
                <Phone size={13} color={TEAL} /> +91 1800-BT-GLOBAL
              </a>
              <a href="mailto:hello@btglobal.in" style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 13.5, color: MID, textDecoration: "none" }}>
                <Mail size={13} color={TEAL} /> hello@btglobal.in
              </a>
            </div>
            <div style={{ marginTop: 22 }}>
              <Link href="/quote" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ padding: "10px 20px", fontSize: 13 }}>
                  Post a Load
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 24, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
          <p style={{ fontSize: 12.5, color: LOW }}>© 2026 B&T Global Internationals. All rights reserved.</p>
          <p style={{ fontSize: 12.5, color: LOW }}>Building Trust Beyond Borders</p>
        </div>
      </div>
    </footer>
  );
}

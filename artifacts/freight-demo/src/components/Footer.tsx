import { Link } from "wouter";
import { Truck, Twitter, Linkedin, Github } from "lucide-react";

const C = { text: "#0A0B14", mid: "rgba(10,11,20,0.5)", low: "rgba(10,11,20,0.35)" };

export function Footer() {
  return (
    <footer style={{
      marginTop: 80,
      borderTop: "1px solid rgba(0,0,0,0.07)",
      background: "rgba(255,255,255,0.55)",
      backdropFilter: "blur(40px)",
      WebkitBackdropFilter: "blur(40px)",
      position: "relative",
      zIndex: 10,
      paddingTop: 64,
      paddingBottom: 32,
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
          {/* Brand */}
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: 9, background: "linear-gradient(145deg,#5B72FF,#818CF8)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.4), 0 4px 12px rgba(99,102,241,0.3)" }}>
                <Truck size={15} color="white" />
              </div>
              <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.5px", color: C.text }}>
                Freight<span style={{ color: "#6366F1" }}>Flow</span>
              </span>
            </Link>
            <p style={{ fontSize: 14, lineHeight: 1.7, color: C.mid, maxWidth: 280, marginBottom: 24 }}>
              India's fastest full-truckload marketplace. Moving more, wasting less. Built for the modern supply chain.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.6)", borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 2px 6px rgba(0,0,0,0.05)", transition: "all 0.2s ease" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.9)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.6)"; }}>
                  <Icon size={14} color={C.mid} />
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: C.low, marginBottom: 16 }}>Product</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {[["Services", "/services"], ["Track Shipment", "/track"], ["Get a Quote", "/quote"], ["Carrier Portal", "#"]].map(([label, to]) => (
                <li key={label}><Link href={to} style={{ fontSize: 14, color: C.mid, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#0A0B14"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(10,11,20,0.5)"; }}>{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: C.low, marginBottom: 16 }}>Company</h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {[["About Us", "/about"], ["Contact", "/contact"], ["Careers", "#"], ["Privacy Policy", "#"]].map(([label, to]) => (
                <li key={label}><Link href={to} style={{ fontSize: 14, color: C.mid, textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#0A0B14"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(10,11,20,0.5)"; }}>{label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 24, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
          <p style={{ fontSize: 13, color: C.low }}>© 2026 FreightFlow Logistics. All rights reserved.</p>
          <span style={{ fontSize: 13, color: C.low }}>Made with precision.</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

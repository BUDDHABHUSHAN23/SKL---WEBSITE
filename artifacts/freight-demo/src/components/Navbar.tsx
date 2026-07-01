import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [loc] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", to: "/services" },
    { label: "Track",    to: "/track"    },
    { label: "Quote",    to: "/quote"    },
    { label: "About",    to: "/about"    },
    { label: "Contact",  to: "/contact"  },
  ];

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(250,250,251,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,0,0,0.06)" : "1px solid transparent",
        boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.04)" : "none",
        padding: scrolled ? "14px 0" : "22px 0",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none", flexShrink: 0 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8, background: "#1A1A2E",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 2px 8px rgba(26,26,46,0.25)"
            }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
              </svg>
            </div>
            <span style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.4px", color: "#1A1A2E" }}>
              Freight<span style={{ color: "#32B392" }}>Flow</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 0 }}>
            {links.map(l => {
              const active = loc === l.to;
              return (
                <Link key={l.to} href={l.to} style={{ textDecoration: "none" }}>
                  <div style={{
                    position: "relative", padding: "7px 18px",
                    fontSize: 14, fontWeight: active ? 600 : 400,
                    color: active ? "#1A1A2E" : "rgba(26,26,46,0.5)",
                    cursor: "pointer", transition: "color 0.2s ease",
                  }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(26,26,46,0.8)"; }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(26,26,46,0.5)"; }}
                  >
                    {l.label}
                    {active && (
                      <div style={{
                        position: "absolute", bottom: 0, left: "50%",
                        transform: "translateX(-50%)",
                        width: 18, height: 2, borderRadius: 2, background: "#32B392"
                      }} />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <Link href="/track" style={{ textDecoration: "none" }}>
              <span style={{ fontSize: 13.5, fontWeight: 500, color: "rgba(26,26,46,0.45)", cursor: "pointer", letterSpacing: 0, transition: "color 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#1A1A2E"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(26,26,46,0.45)"; }}>
                Track
              </span>
            </Link>
            <Link href="/quote" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ padding: "9px 20px", fontSize: 13, gap: 5 }}>
                Post a Load <ArrowRight size={12} />
              </button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="nav-mobile" style={{ background: "none", border: "none", color: "rgba(26,26,46,0.6)", cursor: "pointer", padding: 4, display: "none" }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
            style={{ position: "fixed", top: 68, left: 12, right: 12, zIndex: 99, background: "rgba(250,250,251,0.98)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
          >
            {links.map((l, i) => {
              const active = loc === l.to;
              return (
                <motion.div key={l.to} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                  <Link href={l.to} onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 22px", fontSize: 15, fontWeight: active ? 600 : 400, color: active ? "#1A1A2E" : "rgba(26,26,46,0.5)", textDecoration: "none", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                    {l.label}
                    {active && <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#32B392" }} />}
                  </Link>
                </motion.div>
              );
            })}
            <div style={{ padding: "14px 18px" }}>
              <Link href="/quote" onClick={() => setOpen(false)} style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Post a Load</button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 769px) { .nav-mobile { display: none !important; } }
        @media (max-width: 768px) { .nav-desktop { display: none !important; } .nav-mobile { display: flex !important; } }
      `}</style>
    </>
  );
}

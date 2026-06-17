import { Link, useLocation } from "wouter";
import { Menu, X, Truck, Search, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [loc] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", to: "/services" },
    { label: "Track",    to: "/track" },
    { label: "Quote",    to: "/quote" },
    { label: "About",    to: "/about" },
    { label: "Contact",  to: "/contact" },
  ];

  const navStyle: React.CSSProperties = scrolled ? {
    background: "rgba(6,7,14,0.72)",
    backdropFilter: "blur(60px) saturate(220%) brightness(1.04)",
    WebkitBackdropFilter: "blur(60px) saturate(220%) brightness(1.04)",
    borderBottom: "1px solid rgba(255,255,255,0.09)",
    boxShadow: "0 1px 0 rgba(255,255,255,0.05), 0 4px 28px rgba(0,0,0,0.28)",
    padding: "11px 0",
  } : {
    background: "transparent",
    padding: "20px 0",
  };

  return (
    <>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "all 0.3s ease", ...navStyle }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>

          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, flexShrink: 0,
              background: "linear-gradient(145deg, #5B72FF 0%, #818CF8 100%)",
              borderTop: "1px solid rgba(255,255,255,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 16px rgba(99,102,241,0.5)",
            }}>
              <Truck size={17} color="white" />
            </div>
            <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: "-0.5px", color: "white" }}>
              Freight<span style={{ color: "#A5B4FC" }}>Flow</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 2, flex: 1, justifyContent: "center" }}>
            {links.map(l => {
              const active = loc === l.to;
              return (
                <Link key={l.to} href={l.to} style={{ textDecoration: "none" }}>
                  <div style={{
                    position: "relative",
                    padding: "6px 16px",
                    borderRadius: 100,
                    fontSize: 14,
                    fontWeight: 500,
                    color: active ? "white" : "rgba(255,255,255,0.5)",
                    background: active ? "rgba(255,255,255,0.06)" : "transparent",
                    borderTop: active ? "1px solid rgba(255,255,255,0.28)" : "1px solid transparent",
                    borderLeft: active ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                    borderRight: active ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
                    borderBottom: active ? "1px solid rgba(255,255,255,0.04)" : "1px solid transparent",
                    boxShadow: active ? "inset 0 1px 0 rgba(255,255,255,0.3)" : "none",
                    backdropFilter: active ? "blur(20px)" : "none",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}>
                    {l.label}
                    {active && (
                      <div style={{
                        position: "absolute", bottom: 3, left: "50%", transform: "translateX(-50%)",
                        width: 4, height: 4, borderRadius: "50%",
                        background: "#818CF8", boxShadow: "0 0 8px rgba(129,140,248,0.9)",
                      }} />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ position: "relative" }}>
              <Search size={13} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)", pointerEvents: "none" }} />
              <input
                type="text"
                placeholder="Track ID..."
                style={{
                  padding: "8px 14px 8px 32px",
                  background: "rgba(255,255,255,0.04)",
                  borderTop: "1px solid rgba(255,255,255,0.28)",
                  borderLeft: "1px solid rgba(255,255,255,0.12)",
                  borderRight: "1px solid rgba(255,255,255,0.06)",
                  borderBottom: "1px solid rgba(255,255,255,0.04)",
                  borderRadius: 100,
                  color: "white",
                  fontSize: 13,
                  fontFamily: "inherit",
                  outline: "none",
                  width: 138,
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.32)",
                  transition: "all 0.25s ease",
                }}
                onFocus={e => { e.target.style.width = "176px"; e.target.style.borderTopColor = "rgba(129,140,248,0.6)"; e.target.style.background = "rgba(99,102,241,0.1)"; }}
                onBlur={e => { e.target.style.width = "138px"; e.target.style.borderTopColor = "rgba(255,255,255,0.28)"; e.target.style.background = "rgba(255,255,255,0.04)"; }}
              />
            </div>
            <Link href="/quote" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ padding: "8px 18px", fontSize: 13, gap: 5 }}>
                Post Load <ArrowRight size={12} />
              </button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="nav-mobile" style={{ background: "none", border: "none", color: "rgba(255,255,255,0.8)", cursor: "pointer", padding: 4 }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            style={{
              position: "fixed", top: 68, left: 12, right: 12, zIndex: 99,
              background: "rgba(8,9,18,0.88)",
              backdropFilter: "blur(60px) saturate(220%)",
              WebkitBackdropFilter: "blur(60px) saturate(220%)",
              borderTop: "1px solid rgba(255,255,255,0.35)",
              borderLeft: "1px solid rgba(255,255,255,0.15)",
              borderRight: "1px solid rgba(255,255,255,0.07)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              borderRadius: 20,
              padding: "12px 0",
              boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.45), 0 20px 60px rgba(0,0,0,0.55)",
            }}
          >
            {links.map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <Link href={l.to} onClick={() => setOpen(false)} style={{ display: "block", padding: "13px 24px", fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.75)", textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div style={{ padding: "16px 20px 8px", display: "flex", flexDirection: "column", gap: 10 }}>
              <input type="text" placeholder="Enter Track ID..." style={{ padding: "12px 16px", background: "rgba(255,255,255,0.04)", borderTop: "1px solid rgba(255,255,255,0.25)", borderLeft: "1px solid rgba(255,255,255,0.1)", borderRight: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.04)", borderRadius: 13, color: "white", fontSize: 14, fontFamily: "inherit", outline: "none", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3)" }} />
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

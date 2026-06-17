import { Link, useLocation } from "wouter";
import { Menu, X, Truck, Search, ArrowRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [trackId, setTrackId] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", to: "/services" },
    { label: "Track", to: "/track" },
    { label: "Quote", to: "/quote" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "all 0.3s ease",
          ...(scrolled
            ? {
                background: "rgba(7,8,15,0.8)",
                backdropFilter: "blur(40px) saturate(180%)",
                WebkitBackdropFilter: "blur(40px) saturate(180%)",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                padding: "12px 0",
              }
            : {
                background: "transparent",
                padding: "20px 0",
              }),
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "linear-gradient(135deg, #4F63F5, #818CF8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 20px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}>
              <Truck size={18} color="white" />
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, color: "white", letterSpacing: "-0.5px" }}>
              Freight<span style={{ color: "#818CF8" }}>Flow</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 4, flex: 1, justifyContent: "center" }} className="hidden-mobile">
            {links.map((l) => {
              const active = location === l.to;
              return (
                <Link key={l.to} href={l.to} style={{ textDecoration: "none" }}>
                  <div style={{
                    position: "relative",
                    padding: "6px 16px",
                    borderRadius: 100,
                    fontSize: 14,
                    fontWeight: 500,
                    color: active ? "white" : "rgba(255,255,255,0.55)",
                    background: active ? "rgba(255,255,255,0.08)" : "transparent",
                    border: active ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                    onMouseEnter={e => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)";
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                      }
                    }}
                    onMouseLeave={e => {
                      if (!active) {
                        (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }
                    }}
                  >
                    {l.label}
                    {active && (
                      <div style={{
                        position: "absolute", bottom: -1, left: "50%", transform: "translateX(-50%)",
                        width: 4, height: 4, borderRadius: "50%",
                        background: "#818CF8",
                        boxShadow: "0 0 8px rgba(129,140,248,0.8)",
                      }} />
                    )}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Desktop actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }} className="hidden-mobile">
            <div style={{ position: "relative" }}>
              <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)", pointerEvents: "none" }} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Track ID..."
                value={trackId}
                onChange={e => setTrackId(e.target.value)}
                style={{
                  padding: "8px 14px 8px 34px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 100,
                  color: "white",
                  fontSize: 13,
                  fontFamily: "inherit",
                  outline: "none",
                  width: 140,
                  transition: "all 0.25s ease",
                }}
                onFocus={e => {
                  e.target.style.width = "180px";
                  e.target.style.borderColor = "rgba(99,102,241,0.5)";
                  e.target.style.background = "rgba(99,102,241,0.1)";
                }}
                onBlur={e => {
                  e.target.style.width = "140px";
                  e.target.style.borderColor = "rgba(255,255,255,0.1)";
                  e.target.style.background = "rgba(255,255,255,0.06)";
                }}
              />
            </div>
            <Link href="/quote" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ padding: "9px 20px", fontSize: 13, gap: 6 }}>
                Post Load
                <ArrowRight size={13} />
              </button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: "white", cursor: "pointer", padding: 4, display: "none" }}
            className="show-mobile"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{
              position: "fixed", top: 64, left: 12, right: 12,
              zIndex: 99,
              background: "rgba(10,11,20,0.92)",
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: "16px 0",
              boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={l.to}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block", padding: "12px 24px",
                    fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div style={{ padding: "16px 20px 8px", display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                type="text"
                placeholder="Enter Track ID..."
                style={{
                  padding: "12px 16px", background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14,
                  color: "white", fontSize: 14, fontFamily: "inherit", outline: "none",
                }}
              />
              <Link href="/quote" onClick={() => setMenuOpen(false)} style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Post a Load
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
}

// import { Link, useLocation } from "wouter";
// import { Menu, X, ArrowRight } from "lucide-react";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Logo } from "./Logo";

// const NAVY = "#1A1A2E";
// const TEAL = "#32B392";

// export function Navbar() {
//   const [loc] = useLocation();
//   const [scrolled, setScrolled] = useState(false);
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     const fn = () => setScrolled(window.scrollY > 8);
//     window.addEventListener("scroll", fn, { passive: true });
//     return () => window.removeEventListener("scroll", fn);
//   }, []);

//   const links = [
//     { label: "Services", to: "/services" },
//     { label: "Track",    to: "/track"    },
//     { label: "Quote",    to: "/quote"    },
//     { label: "About",    to: "/about"    },
//     { label: "Contact",  to: "/contact"  },
//   ];

//   return (
//     <>
//       <header style={{
//         position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
//         transition: "all 0.35s ease",
//         background: scrolled ? "rgba(250,250,251,0.95)" : "rgba(250,250,251,0.6)",
//         backdropFilter: "blur(24px)",
//         WebkitBackdropFilter: "blur(24px)",
//         borderBottom: `1px solid ${scrolled ? "rgba(0,0,0,0.07)" : "transparent"}`,
//         boxShadow: scrolled ? "0 1px 32px rgba(0,0,0,0.05)" : "none",
//         padding: scrolled ? "10px 0" : "16px 0",
//       }}>
//         <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

//           {/* SKL — Shree Krishna Logistics */}
//           <Link
//             href="/"
//             style={{
//               display: "flex",
//               alignItems: "center",
//               textDecoration: "none",
//               flexShrink: 0,
//             }}
//           >
//             <Logo useImage height={42} />
//           </Link>

//           {/* Desktop nav */}
//           <nav className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 0 }}>
//             {links.map(l => {
//               const active = loc === l.to;
//               return (
//                 <Link key={l.to} href={l.to} style={{ textDecoration: "none" }}>
//                   <div
//                     style={{
//                       position: "relative", padding: "7px 18px",
//                       fontSize: 14, fontWeight: active ? 600 : 400,
//                       color: active ? NAVY : "rgba(26,26,46,0.48)",
//                       cursor: "pointer", transition: "color 0.2s ease",
//                     }}
//                     onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = NAVY; }}
//                     onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(26,26,46,0.48)"; }}
//                   >
//                     {l.label}
//                     {active && (
//                       <div style={{
//                         position: "absolute", bottom: 0, left: "50%",
//                         transform: "translateX(-50%)",
//                         width: 20, height: 2, borderRadius: 2, background: TEAL,
//                       }} />
//                     )}
//                   </div>
//                 </Link>
//               );
//             })}
//           </nav>

//           {/* CTA */}
//           <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
//             <Link href="/track" style={{ textDecoration: "none" }}>
//               <span
//                 style={{ fontSize: 13.5, fontWeight: 500, color: "rgba(26,26,46,0.4)", cursor: "pointer", transition: "color 0.2s" }}
//                 onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = NAVY; }}
//                 onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(26,26,46,0.4)"; }}
//               >
//                 Track Shipment
//               </span>
//             </Link>
//             <Link href="/quote" style={{ textDecoration: "none" }}>
//               <button className="btn-primary" style={{ padding: "9px 20px", fontSize: 13, gap: 5 }}>
//                 Post a Load <ArrowRight size={12} />
//               </button>
//             </Link>
//           </div>

//           {/* Mobile */}
//           <button
//             onClick={() => setOpen(!open)}
//             className="nav-mobile"
//             style={{ background: "none", border: "none", color: "rgba(26,26,46,0.55)", cursor: "pointer", padding: 4, display: "none" }}
//           >
//             {open ? <X size={20} /> : <Menu size={20} />}
//           </button>
//         </div>
//       </header>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}
//             style={{ position: "fixed", top: 68, left: 12, right: 12, zIndex: 99, background: "rgba(250,250,251,0.98)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
//           >
//             {links.map((l, i) => {
//               const active = loc === l.to;
//               return (
//                 <motion.div key={l.to} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
//                   <Link href={l.to} onClick={() => setOpen(false)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 22px", fontSize: 15, fontWeight: active ? 600 : 400, color: active ? NAVY : "rgba(26,26,46,0.5)", textDecoration: "none", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
//                     {l.label}
//                     {active && <div style={{ width: 6, height: 6, borderRadius: "50%", background: TEAL }} />}
//                   </Link>
//                 </motion.div>
//               );
//             })}
//             <div style={{ padding: "14px 18px" }}>
//               <Link href="/quote" onClick={() => setOpen(false)} style={{ textDecoration: "none" }}>
//                 <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>Post a Load</button>
//               </Link>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style>{`
//         @media (min-width: 769px) { .nav-mobile { display: none !important; } }
//         @media (max-width: 768px) { .nav-desktop { display: none !important; } .nav-mobile { display: flex !important; } .brand-text { display: none !important; } }
//       `}</style>
//     </>
//   );
// }
import { Link, useLocation } from 'wouter';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';

const NAVY = '#1A1A2E';
const TEAL = '#32B392';

export function Navbar() {
  const [loc] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [loc]);

  // lock body scroll + close on Escape while mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const links = [
    { label: 'Services', to: '/services' },
    { label: 'Track', to: '/track' },
    { label: 'Quote', to: '/quote' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Gallery', to: '/gallery' },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.35s ease',
          background: scrolled ? 'rgba(250,250,251,0.85)' : 'rgba(250,250,251,0.5)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: `1px solid ${scrolled ? 'rgba(0,0,0,0.06)' : 'transparent'}`,
          boxShadow: scrolled ? '0 8px 30px rgba(26,26,46,0.06)' : 'none',
          padding: scrolled ? '10px 0' : '18px 0',
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '0 48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* SKL — Shree Krishna Logistics */}
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              flexShrink: 0,
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <Logo useImage height={42} />
          </Link>

          {/* Desktop nav — pill with sliding active background */}
          <nav
            className="nav-desktop"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              padding: 4,
              borderRadius: 100,
              background: 'rgba(26,26,46,0.035)',
              border: '1px solid rgba(26,26,46,0.05)',
            }}
          >
            {links.map((l) => {
              const active = loc === l.to;
              return (
                <Link key={l.to} href={l.to} style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      position: 'relative',
                      padding: '8px 18px',
                      fontSize: 13.5,
                      fontWeight: active ? 600 : 500,
                      color: active ? '#fff' : 'rgba(26,26,46,0.55)',
                      cursor: 'pointer',
                      borderRadius: 100,
                      transition: 'color 0.2s ease',
                      zIndex: 1,
                    }}
                    onMouseEnter={(e) => {
                      if (!active) (e.currentTarget as HTMLElement).style.color = NAVY;
                    }}
                    onMouseLeave={(e) => {
                      if (!active)
                        (e.currentTarget as HTMLElement).style.color = 'rgba(26,26,46,0.55)';
                    }}
                  >
                    {active && (
                      <motion.div
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: 100,
                          background: NAVY,
                          zIndex: -1,
                        }}
                      />
                    )}
                    {l.label}
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div
            className="nav-desktop"
            style={{ display: 'flex', alignItems: 'center', gap: 16, flexShrink: 0 }}
          >
            <Link href="/track" style={{ textDecoration: 'none' }}>
              <span
                style={{
                  fontSize: 13.5,
                  fontWeight: 500,
                  color: 'rgba(26,26,46,0.45)',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = NAVY)}
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = 'rgba(26,26,46,0.45)')
                }
              >
                Track Shipment
              </span>
            </Link>
            <Link href="/quote" style={{ textDecoration: 'none' }}>
              <button
                className="btn-primary group"
                style={{
                  padding: '10px 20px',
                  fontSize: 13,
                  gap: 5,
                  display: 'inline-flex',
                  alignItems: 'center',
                  boxShadow: `0 6px 18px rgba(50,179,146,0.3)`,
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 10px 26px rgba(50,179,146,0.42)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 6px 18px rgba(50,179,146,0.3)';
                }}
              >
                Post a Load <ArrowRight size={12} />
              </button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="nav-mobile"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            style={{
              background: open ? 'rgba(26,26,46,0.06)' : 'none',
              border: 'none',
              color: 'rgba(26,26,46,0.65)',
              cursor: 'pointer',
              padding: 8,
              borderRadius: 10,
              display: 'none',
              transition: 'background 0.2s ease',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                style={{ display: 'flex' }}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            {/* backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 98,
                background: 'rgba(26,26,46,0.25)',
                backdropFilter: 'blur(2px)',
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                position: 'fixed',
                top: 68,
                left: 12,
                right: 12,
                zIndex: 99,
                background: 'rgba(250,250,251,0.98)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(0,0,0,0.07)',
                borderRadius: 20,
                overflow: 'hidden',
                boxShadow: '0 24px 70px rgba(26,26,46,0.16)',
              }}
            >
              {links.map((l, i) => {
                const active = loc === l.to;
                return (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={l.to}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '15px 22px',
                        fontSize: 15,
                        fontWeight: active ? 600 : 500,
                        color: active ? NAVY : 'rgba(26,26,46,0.55)',
                        background: active ? 'rgba(50,179,146,0.06)' : 'transparent',
                        textDecoration: 'none',
                        borderBottom: '1px solid rgba(0,0,0,0.05)',
                      }}
                    >
                      {l.label}
                      {active && (
                        <div
                          style={{ width: 6, height: 6, borderRadius: '50%', background: TEAL }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
              <div style={{ padding: '16px 18px' }}>
                <Link href="/quote" style={{ textDecoration: 'none' }}>
                  <button
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      padding: '13px 0',
                      fontSize: 14,
                    }}
                  >
                    Post a Load <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 769px) { .nav-mobile { display: none !important; } }
        @media (max-width: 768px) { .nav-desktop { display: none !important; } .nav-mobile { display: flex !important; } .brand-text { display: none !important; } }
      `}</style>
    </>
  );
}

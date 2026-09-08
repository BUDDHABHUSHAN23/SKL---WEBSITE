import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Logo } from './Logo';

const NAVY = '#1A1A2E';
const TEAL = '#32B392';

export default function Navbar() {
  const [loc] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollYRef = useRef(0);
  const [navbarHeight, setNavbarHeight] = useState(72);

  // Measure navbar height
  useEffect(() => {
    if (headerRef.current) {
      setNavbarHeight(headerRef.current.offsetHeight);
    }
  }, [scrolled, open]);

  // expose navbar height as a CSS variable so layout can offset content responsively
  useEffect(() => {
    try {
      document.documentElement.style.setProperty('--navbar-height', `${navbarHeight}px`);
    } catch (e) {
      /* server-side or restricted env */
    }
    return () => {
      try {
        document.documentElement.style.removeProperty('--navbar-height');
      } catch (e) {}
    };
  }, [navbarHeight]);

  useEffect(() => {
    let ticking = false;
    const fn = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const isScrolled = currentScrollY > 8;

          // Hide on scroll down, show on scroll up
          if (currentScrollY > lastScrollYRef.current && currentScrollY > 80) {
            setHidden(true);
          } else {
            setHidden(false);
          }

          setScrolled(isScrolled);
          lastScrollYRef.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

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
      {/* Spacer removed — layout handles top offset to avoid duplicate gap */}

      <motion.header
        ref={headerRef}
        animate={{
          y: hidden ? -navbarHeight : 0,
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
          willChange: 'transform',
          background: scrolled ? 'rgba(250,250,251,0.92)' : 'rgba(250,250,251,0.6)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: `1px solid ${scrolled ? 'rgba(0,0,0,0.06)' : 'transparent'}`,
          boxShadow: scrolled ? '0 4px 30px rgba(26,26,46,0.08)' : 'none',
        }}
      >
        <div style={{ width: '100%', boxSizing: 'border-box' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              padding: scrolled ? '8px 24px' : '16px 48px',
              transition: 'padding 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              boxSizing: 'border-box',
            }}
          >
            <div
              className="page-container"
              style={{
                paddingTop: 0,
                paddingBottom: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: 'var(--layout-width, 100%)',
                maxWidth: 1280,
                margin: 0,
                boxSizing: 'border-box',
              }}
            >
              {/* Logo */}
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
                <Logo useImage height={scrolled ? 36 : 42} />
              </Link>

              {/* Desktop nav — pill with sliding active background */}
              <nav
                className="nav-desktop"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  padding: '4px 6px',
                  borderRadius: 100,
                  background: scrolled ? 'rgba(26,26,46,0.04)' : 'rgba(26,26,46,0.035)',
                  border: '1px solid rgba(26,26,46,0.05)',
                  transition: 'background 0.3s ease',
                }}
              >
                {links.map((l) => {
                  const active = loc === l.to;
                  return (
                    <Link key={l.to} href={l.to} style={{ textDecoration: 'none' }}>
                      <motion.div
                        whileHover={!active ? { scale: 1.02 } : {}}
                        whileTap={{ scale: 0.97 }}
                        style={{
                          position: 'relative',
                          padding: scrolled ? '6px 14px' : '8px 18px',
                          fontSize: scrolled ? 13 : 13.5,
                          fontWeight: active ? 600 : 500,
                          color: active ? '#fff' : 'rgba(26,26,46,0.55)',
                          cursor: 'pointer',
                          borderRadius: 100,
                          transition: 'all 0.2s ease',
                          zIndex: 1,
                          whiteSpace: 'nowrap',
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
                      </motion.div>
                    </Link>
                  );
                })}
              </nav>

              {/* CTA */}
              <div
                className="nav-desktop"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: scrolled ? 12 : 16,
                  flexShrink: 0,
                  transition: 'gap 0.3s ease',
                }}
              >
                <Link href="/track" style={{ textDecoration: 'none' }}>
                  <motion.span
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      fontSize: scrolled ? 13 : 13.5,
                      fontWeight: 500,
                      color: 'rgba(26,26,46,0.45)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = NAVY)}
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.color = 'rgba(26,26,46,0.45)')
                    }
                  >
                    Track Shipment
                  </motion.span>
                </Link>
                <Link href="/quote" style={{ textDecoration: 'none' }}>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="btn-primary group"
                    style={{
                      padding: scrolled ? '8px 16px' : '10px 20px',
                      fontSize: scrolled ? 12.5 : 13,
                      gap: 5,
                      display: 'inline-flex',
                      alignItems: 'center',
                      borderRadius: 100,
                      border: 'none',
                      background: TEAL,
                      color: '#fff',
                      fontWeight: 600,
                      cursor: 'pointer',
                      boxShadow: `0 4px 16px rgba(50,179,146,0.3)`,
                      transition: 'all 0.3s ease',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(50,179,146,0.42)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(50,179,146,0.3)';
                    }}
                  >
                    Post a Load <ArrowRight size={scrolled ? 11 : 12} />
                  </motion.button>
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
          </div>
        </div>
      </motion.header>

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
              className="nav-mobile-menu"
              style={{
                position: 'fixed',
                top: navbarHeight + 8,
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
                      onClick={() => setOpen(false)}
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
                <Link
                  href="/quote"
                  onClick={() => setOpen(false)}
                  style={{ textDecoration: 'none' }}
                >
                  <button
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      padding: '13px 0',
                      fontSize: 14,
                      borderRadius: 100,
                      border: 'none',
                      background: TEAL,
                      color: '#fff',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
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
        @media (min-width: 1025px) {
          .nav-mobile { display: none !important; }
        }
        @media (max-width: 1024px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
          .nav-mobile-menu { left: 12px; right: 12px; }
        }

        /* Responsive padding adjustments */
        @media (max-width: 768px) {
          header > div {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
          .nav-mobile-menu { left: 14px; right: 14px; border-radius: 16px; }
        }

        @media (max-width: 480px) {
          header > div {
            padding-left: 12px !important;
            padding-right: 12px !important;
          }
          .nav-mobile-menu { left: 8px; right: 8px; border-radius: 12px; }
          .nav-mobile-menu a { padding: 12px 16px !important; font-size: 14px !important; }
          .nav-mobile-menu .btn-primary { padding: 12px 0 !important; font-size: 14px !important; }
        }
      `}</style>
    </>
  );
}

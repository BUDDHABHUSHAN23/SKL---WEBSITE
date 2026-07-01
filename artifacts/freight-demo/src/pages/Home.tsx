import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Package, Zap, MapPin, ThermometerSnowflake, Clock, Shield, TrendingUp, CheckCircle, Star } from "lucide-react";
import { Link } from "wouter";

const NAVY = "#1A1A2E";
const NAVY2 = "#29488C";
const TEAL = "#32B392";
const BODY = "#4A5568";
const MUTED = "rgba(26,26,46,0.38)";

/* ─── count-up ────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1600) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  const nodeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (nodeRef.current) obs.observe(nodeRef.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return { val, nodeRef };
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { val, nodeRef } = useCountUp(value);
  return (
    <div ref={nodeRef}>
      <div style={{ fontSize: 36, fontWeight: 800, color: NAVY, letterSpacing: "-1.5px", lineHeight: 1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ marginTop: 6, fontSize: 11.5, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {label}
      </div>
    </div>
  );
}

const PARTNERS = ["TATA STEEL", "RELIANCE", "MAHINDRA", "ASIAN PAINTS", "ITC", "DABUR", "FLIPKART", "AMAZON IN", "NESTLE", "HUL"];

export default function Home() {
  const [mode, setMode] = useState<"shipper" | "carrier">("shipper");
  const [scrollY, setScrollY] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Track scroll for parallax
  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const shipper = {
    eyebrow: "For Shippers",
    h1: "Building Trust",
    h2: "Beyond Borders.",
    sub: "India's most reliable full-truckload network. 50,000 verified trucks across 800 cities — matching your cargo to the right carrier in under 4 hours.",
    cta: "Post a Load",
    ctaHref: "/quote",
    secondary: "See how it works",
    secondaryHref: "/services",
  };
  const carrier = {
    eyebrow: "For Carriers",
    h1: "List Your Fleet.",
    h2: "Earn 30% More.",
    sub: "Join 50,000 truck owners already earning more with guaranteed load matching, instant digital payments, and zero broker cuts.",
    cta: "Register Your Fleet",
    ctaHref: "/contact",
    secondary: "Learn about carrier benefits",
    secondaryHref: "/services",
  };
  const content = mode === "shipper" ? shipper : carrier;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section ref={heroRef} style={{
        position: "relative",
        minHeight: "calc(100vh - 72px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
        background: "#FAFAFB",
      }}>
        {/* ── BACKGROUND VIDEO with scroll parallax ── */}
        <div style={{
          position: "absolute", inset: 0, overflow: "hidden", zIndex: 0,
          transform: `translateY(${scrollY * 0.35}px)`,
          willChange: "transform",
        }}>
          <video
            ref={videoRef}
            autoPlay muted loop playsInline preload="auto"
            style={{
              position: "absolute", inset: 0, width: "100%", height: "115%",
              objectFit: "cover", objectPosition: "center",
            }}
          >
            {/* Truck/highway royalty-free videos */}
            <source src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-highway-in-the-desert-4413-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-truck-on-a-highway-at-sunset-1210-large.mp4" type="video/mp4" />
          </video>
          {/* Overlay — enough to read text, but video is visible */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(180deg, rgba(250,250,251,0.82) 0%, rgba(250,250,251,0.70) 50%, rgba(250,250,251,0.88) 100%)",
          }} />
          {/* Dot grid overlay */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            opacity: 0.7,
          }} />
        </div>

        {/* Watermark text */}
        <div aria-hidden style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -52%)",
          fontSize: "clamp(80px,14vw,180px)",
          fontWeight: 900, letterSpacing: "-5px",
          color: "rgba(26,26,46,0.028)",
          whiteSpace: "nowrap", userSelect: "none", pointerEvents: "none", zIndex: 1, lineHeight: 1,
        }}>
          WORLDWIDE
        </div>

        {/* Thin top border */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(0,0,0,0.04)", zIndex: 2 }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 48px 80px", width: "100%", position: "relative", zIndex: 2 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 460px", gap: 80, alignItems: "center" }}>

            {/* LEFT */}
            <div>
              {/* Mode toggle */}
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                style={{ display: "flex", gap: 0, marginBottom: 40, border: "1px solid rgba(0,0,0,0.1)", borderRadius: 100, padding: 3, background: "rgba(255,255,255,0.85)", width: "fit-content", boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
                {(["shipper", "carrier"] as const).map(m => (
                  <button key={m} onClick={() => setMode(m)} style={{
                    padding: "7px 20px", borderRadius: 100, fontSize: 12.5, fontWeight: 600,
                    border: "none", cursor: "pointer", fontFamily: "inherit",
                    transition: "all 0.22s ease",
                    background: mode === m ? NAVY : "transparent",
                    color: mode === m ? "white" : "rgba(26,26,46,0.42)",
                    letterSpacing: "0.01em",
                  }}>
                    {m === "shipper" ? "I Need a Truck" : "I Have a Truck"}
                  </button>
                ))}
              </motion.div>

              {/* Eyebrow */}
              <AnimatePresence mode="wait">
                <motion.div key={mode + "e"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                  <span className="chip" style={{ marginBottom: 18, display: "inline-flex" }}>
                    <span className="pulse-dot" /> {content.eyebrow}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Headline */}
              <AnimatePresence mode="wait">
                <motion.h1 key={mode + "h"}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{ fontSize: "clamp(52px,6vw,88px)", fontWeight: 900, lineHeight: 0.97, letterSpacing: "-3.5px", color: NAVY, marginBottom: 8 }}>
                  {content.h1}<br />
                  <span style={{ color: NAVY2 }}>{content.h2}</span>
                </motion.h1>
              </AnimatePresence>

              {/* Sub */}
              <AnimatePresence mode="wait">
                <motion.p key={mode + "s"}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, delay: 0.06 }}
                  style={{ fontSize: 17, lineHeight: 1.72, color: BODY, maxWidth: 490, marginTop: 24, marginBottom: 38 }}>
                  {content.sub}
                </motion.p>
              </AnimatePresence>

              {/* CTAs */}
              <AnimatePresence mode="wait">
                <motion.div key={mode + "c"}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 48, flexWrap: "wrap" }}>
                  <Link href={content.ctaHref} style={{ textDecoration: "none" }}>
                    <button className="btn-primary" style={{ fontSize: 15, padding: "14px 32px", gap: 8 }}>
                      {content.cta} <ArrowRight size={15} />
                    </button>
                  </Link>
                  <Link href={content.secondaryHref} style={{ textDecoration: "none" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 14, fontWeight: 500, color: "rgba(26,26,46,0.48)", cursor: "pointer", borderBottom: "1px solid rgba(26,26,46,0.16)", paddingBottom: 1, transition: "color 0.2s, border-color 0.2s" }}
                      onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = NAVY; el.style.borderBottomColor = "rgba(26,26,46,0.5)"; }}
                      onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = "rgba(26,26,46,0.48)"; el.style.borderBottomColor = "rgba(26,26,46,0.16)"; }}>
                      {content.secondary} <ArrowUpRight size={13} />
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Trust */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {[
                  { icon: Shield, label: "100% Insured Cargo" },
                  { icon: TrendingUp, label: "30% Avg Cost Saving" },
                  { icon: CheckCircle, label: "98.4% Match Rate" },
                  { icon: Star, label: "4.9 / 5 Rating" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Icon size={12} color={TEAL} />
                    <span style={{ fontSize: 12, color: MUTED, fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT — clean white card */}
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}>
              <div style={{ background: "rgba(255,255,255,0.95)", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 20, padding: "36px 32px", boxShadow: "0 24px 64px rgba(0,0,0,0.1), 0 4px 16px rgba(0,0,0,0.04)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 26 }}>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: MUTED, marginBottom: 5 }}>Instant Quote</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: NAVY, letterSpacing: "-0.5px" }}>Get a Price in 30s</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 11px", background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.3)", borderRadius: 100 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: TEAL, display: "inline-block" }} className="pulse-dot" />
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: TEAL }}>Live</span>
                  </div>
                </div>

                <form style={{ display: "flex", flexDirection: "column", gap: 13 }} onSubmit={e => e.preventDefault()}>
                  {[{ label: "Pickup City", placeholder: "e.g. Mumbai, MH" }, { label: "Drop City", placeholder: "e.g. Delhi, NCR" }].map(f => (
                    <div key={f.label}>
                      <label style={{ display: "block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>{f.label}</label>
                      <div style={{ position: "relative" }}>
                        <MapPin size={13} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(26,26,46,0.22)", pointerEvents: "none" }} />
                        <input type="text" placeholder={f.placeholder} className="glass-input" style={{ paddingLeft: 38 }} />
                      </div>
                    </div>
                  ))}

                  <div>
                    <label style={{ display: "block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>Load Type</label>
                    <div style={{ position: "relative" }}>
                      <select className="glass-select">
                        <option>Full Truckload (FTL)</option>
                        <option>Part Truckload (PTL)</option>
                        <option>Cold Chain</option>
                        <option>Express Delivery</option>
                      </select>
                      <div style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", fontSize: 9, color: MUTED, pointerEvents: "none" }}>▼</div>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary" style={{ marginTop: 6, padding: "14px 24px", fontSize: 14.5, width: "100%", justifyContent: "center" }}>
                    Get Instant Quote <ArrowRight size={15} />
                  </button>
                </form>

                <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#16A34A" }} />
                  <span style={{ fontSize: 11.5, color: MUTED }}>
                    Avg. quote in <strong style={{ color: NAVY }}>28 seconds</strong> · No commitment
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, zIndex: 2, cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}>
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: MUTED }}>Scroll</span>
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            style={{ width: 20, height: 32, border: `1.5px solid rgba(26,26,46,0.18)`, borderRadius: 10, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: 4 }}>
            <div style={{ width: 4, height: 8, borderRadius: 2, background: "rgba(26,26,46,0.25)" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── PARTNER LOGO BAR ──────────────────────────────────────── */}
      <section style={{ borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)", background: "#fff", padding: "26px 0", overflow: "hidden", position: "relative", zIndex: 10 }}>
        <div style={{ marginBottom: 13, textAlign: "center", fontSize: 9.5, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(26,26,46,0.28)" }}>
          Trusted by India's largest enterprises
        </div>
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
          <div className="ticker-track" style={{ display: "flex", gap: 60, whiteSpace: "nowrap", width: "fit-content", alignItems: "center" }}>
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div key={`ticker-${i}`} style={{ display: "flex", alignItems: "center", gap: 9, flexShrink: 0 }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, background: "rgba(0,0,0,0.08)" }} />
                <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.06em", color: "rgba(26,26,46,0.2)", textTransform: "uppercase" }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section style={{ padding: "72px 48px", maxWidth: 1280, margin: "0 auto", width: "100%", position: "relative", zIndex: 10 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
          {[
            { value: 50000, suffix: "+", label: "Trucks on Platform" },
            { value: 800,   suffix: "",  label: "Cities Connected"   },
            { value: 2,     suffix: "M+",label: "Tons Moved / Month" },
            { value: 4,     suffix: "hr",label: "Avg Match Time"     },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ padding: "0 36px", borderRight: i < 3 ? "1px solid rgba(0,0,0,0.07)" : "none" }}>
              <Stat {...s} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section style={{ background: "#fff", borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)", padding: "80px 48px", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 52 }}>
            <span className="chip" style={{ marginBottom: 14, display: "inline-flex" }}>HOW IT WORKS</span>
            <h2 style={{ fontSize: "clamp(28px,3vw,44px)", fontWeight: 800, letterSpacing: "-1.5px", color: NAVY, marginTop: 12, maxWidth: 440 }}>
              Post to delivery,<br />in four hours flat.
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, overflow: "hidden" }}>
            {[
              { icon: Package, step: "01", title: "Post Your Load",  desc: "Enter pickup, drop, load type and weight. Get market pricing instantly — no calls, no back-and-forth." },
              { icon: Zap,     step: "02", title: "Get Matched",     desc: "Our algorithm pairs you with the nearest verified carrier. Typical match time is under four hours." },
              { icon: MapPin,  step: "03", title: "Track Live",      desc: "Real-time GPS updates, digital ePOD, and milestone alerts delivered straight to your phone." },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div style={{ background: "#fff", padding: "40px 36px", height: "100%" }}>
                  <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: "0.14em", color: TEAL, marginBottom: 20, textTransform: "uppercase" }}>Step {s.step}</div>
                  <div style={{ width: 44, height: 44, borderRadius: 12, border: "1px solid rgba(0,0,0,0.08)", background: "#FAFAFB", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <s.icon size={20} color={NAVY} strokeWidth={1.8} />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: NAVY, marginBottom: 10, letterSpacing: "-0.3px" }}>{s.title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.72, color: BODY }}>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERO IMAGE ROW ─────────────────────────────────────────── */}
      <section style={{ padding: "80px 48px", maxWidth: 1280, margin: "0 auto", width: "100%", position: "relative", zIndex: 10 }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
          <div>
            <span className="chip" style={{ marginBottom: 14, display: "inline-flex" }}>OUR NETWORK</span>
            <h2 style={{ fontSize: "clamp(26px,2.8vw,40px)", fontWeight: 800, letterSpacing: "-1px", color: NAVY, marginTop: 12 }}>
              Freight that moves<br />as fast as business.
            </h2>
          </div>
          <Link href="/services" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: MUTED, borderBottom: "1px solid rgba(26,26,46,0.15)", paddingBottom: 1, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              All services <ArrowUpRight size={13} />
            </span>
          </Link>
        </motion.div>

        {/* Image + service cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {/* Big image card */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ gridRow: "span 2" }}>
            <div style={{ borderRadius: 16, overflow: "hidden", height: "100%", minHeight: 420, position: "relative", background: "#E8ECF4" }}>
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=75"
                alt="Freight truck on highway"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                loading="lazy"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(26,26,46,0.65) 0%, transparent 55%)" }} />
              <div style={{ position: "absolute", bottom: 24, left: 24, right: 24 }}>
                <span style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: 8, display: "block" }}>Full Truckload</span>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", lineHeight: 1.3 }}>Dedicated trucks, direct routes. Pan-India.</div>
              </div>
            </div>
          </motion.div>

          {/* Top right image */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <div style={{ borderRadius: 16, overflow: "hidden", height: 200, position: "relative", background: "#E8F4EF" }}>
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=75"
                alt="Cold chain logistics"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(26,26,46,0.55) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: 16, left: 18 }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Cold Chain</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>−20°C to +25°C transport</div>
              </div>
            </div>
          </motion.div>

          {/* Top right card */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            <div style={{ background: NAVY, borderRadius: 16, height: 200, padding: "24px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: TEAL, letterSpacing: "0.12em", textTransform: "uppercase" }}>Express Relay</div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#fff", letterSpacing: "-1px", lineHeight: 1 }}>24hr</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>Guaranteed door-to-door with team-driver relay and SLA penalty protection.</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: TEAL }} />
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>Available 24/7 across highway corridors</span>
              </div>
            </div>
          </motion.div>

          {/* Bottom right image */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <div style={{ borderRadius: 16, overflow: "hidden", height: 200, position: "relative", background: "#F4EEE8" }}>
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=75"
                alt="Container logistics"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                loading="lazy"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(26,26,46,0.55) 0%, transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: 16, left: 18 }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "rgba(255,255,255,0.7)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Part Truckload</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>Share cost, not quality</div>
              </div>
            </div>
          </motion.div>

          {/* Bottom right card */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}>
            <div style={{ background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.2)", borderRadius: 16, height: 200, padding: "24px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: TEAL, letterSpacing: "0.12em", textTransform: "uppercase" }}>Live Tracking</div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: NAVY, letterSpacing: "-1px", lineHeight: 1 }}>GPS</div>
                <div style={{ fontSize: 13, color: BODY, marginTop: 6 }}>Real-time location, ePOD, and milestone alerts for every shipment.</div>
              </div>
              <Link href="/track" style={{ textDecoration: "none" }}>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: TEAL, display: "flex", alignItems: "center", gap: 4 }}>
                  Track a shipment <ArrowUpRight size={12} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── DARK CTA ──────────────────────────────────────────────── */}
      <section style={{ background: NAVY, padding: "72px 48px", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: TEAL, marginBottom: 20 }}>Customer Story</div>
            <blockquote style={{ fontSize: "clamp(18px,2vw,26px)", fontWeight: 600, lineHeight: 1.5, color: "rgba(255,255,255,0.9)", fontStyle: "italic", marginBottom: 24, letterSpacing: "-0.5px" }}>
              "B&T Global cut our logistics cost by 28% in the first quarter. The live tracking gives us complete peace of mind."
            </blockquote>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>Aditya Singhania</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", marginTop: 3 }}>Head of Supply Chain, Mahindra Retail</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} style={{ textAlign: "right" }}>
            <h2 style={{ fontSize: "clamp(28px,3vw,44px)", fontWeight: 800, letterSpacing: "-1.5px", color: "#fff", marginBottom: 16, lineHeight: 1.1 }}>
              Ready to move smarter?
            </h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", marginBottom: 32, lineHeight: 1.65 }}>
              Join 10,000+ shippers and carriers already on the platform.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <Link href="/quote" style={{ textDecoration: "none" }}>
                <button style={{ padding: "13px 28px", background: "#fff", color: NAVY, border: "none", borderRadius: 100, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, boxShadow: "0 4px 20px rgba(0,0,0,0.25)", transition: "all 0.2s ease" }}>
                  Post a Load <ArrowRight size={14} />
                </button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <button style={{ padding: "13px 24px", background: "transparent", color: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.18)", borderRadius: 100, fontWeight: 500, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s ease" }}>
                  Talk to Sales
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

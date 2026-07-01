import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Package, Zap, MapPin, ThermometerSnowflake, Clock, Shield, TrendingUp, CheckCircle } from "lucide-react";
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
      <div style={{ fontSize: 34, fontWeight: 800, color: NAVY, letterSpacing: "-1.5px", lineHeight: 1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ marginTop: 6, fontSize: 12, fontWeight: 500, color: MUTED, textTransform: "uppercase", letterSpacing: "0.09em" }}>
        {label}
      </div>
    </div>
  );
}

/* ─── partner logos (text-based, grayscale) ─────────────────── */
const PARTNERS = ["TATA STEEL", "RELIANCE", "MAHINDRA", "ASIAN PAINTS", "ITC", "DABUR", "FLIPKART", "AMAZON IN"];

export default function Home() {
  const [mode, setMode] = useState<"shipper" | "carrier">("shipper");

  const shipper = {
    eyebrow: "For Shippers",
    h1: "Move More.",
    h2: "Waste Less.",
    sub: "India's fastest full-truckload marketplace. 50,000 verified trucks across 800 cities. Average load-to-truck match time: 4 hours.",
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
      <section style={{
        position: "relative",
        minHeight: "calc(100vh - 72px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        overflow: "hidden",
      }}>
        {/* Watermark text */}
        <div aria-hidden style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "clamp(100px,16vw,200px)",
          fontWeight: 900,
          letterSpacing: "-6px",
          color: "rgba(26,26,46,0.034)",
          whiteSpace: "nowrap",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
          lineHeight: 1,
        }}>
          WORLDWIDE
        </div>

        {/* Thin horizontal rule — top of content */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(0,0,0,0.04)" }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "72px 48px 80px", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 480px", gap: 80, alignItems: "center" }}>

            {/* LEFT */}
            <div>
              {/* Mode toggle */}
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", gap: 0, marginBottom: 44, border: "1px solid rgba(0,0,0,0.1)", borderRadius: 100, padding: 3, background: "#fff", width: "fit-content", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
                {(["shipper", "carrier"] as const).map(m => (
                  <button key={m} onClick={() => setMode(m)} style={{
                    padding: "7px 20px", borderRadius: 100, fontSize: 12.5, fontWeight: 600,
                    border: "none", cursor: "pointer", fontFamily: "inherit",
                    transition: "all 0.22s ease",
                    background: mode === m ? NAVY : "transparent",
                    color: mode === m ? "white" : "rgba(26,26,46,0.45)",
                    letterSpacing: "0.01em",
                  }}>
                    {m === "shipper" ? "I Need a Truck" : "I Have a Truck"}
                  </button>
                ))}
              </motion.div>

              {/* Eyebrow */}
              <AnimatePresence mode="wait">
                <motion.div key={mode + "e"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
                  <span className="chip" style={{ marginBottom: 20, display: "inline-flex" }}>
                    <span className="pulse-dot" /> {content.eyebrow}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Headline */}
              <AnimatePresence mode="wait">
                <motion.h1
                  key={mode + "h"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{
                    fontSize: "clamp(56px, 6.5vw, 92px)",
                    fontWeight: 900,
                    lineHeight: 0.97,
                    letterSpacing: "-3.5px",
                    color: NAVY,
                    marginBottom: 8,
                  }}
                >
                  {content.h1}<br />
                  <span style={{ color: NAVY2 }}>{content.h2}</span>
                </motion.h1>
              </AnimatePresence>

              {/* Sub */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={mode + "s"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, delay: 0.06 }}
                  style={{ fontSize: 17, lineHeight: 1.72, color: BODY, maxWidth: 480, marginTop: 24, marginBottom: 40 }}
                >
                  {content.sub}
                </motion.p>
              </AnimatePresence>

              {/* CTAs */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode + "c"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 52, flexWrap: "wrap" }}
                >
                  <Link href={content.ctaHref} style={{ textDecoration: "none" }}>
                    <button className="btn-primary" style={{ fontSize: 15, padding: "14px 32px", gap: 8 }}>
                      {content.cta} <ArrowRight size={15} />
                    </button>
                  </Link>
                  <Link href={content.secondaryHref} style={{ textDecoration: "none" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 14, fontWeight: 500, color: "rgba(26,26,46,0.5)", cursor: "pointer", borderBottom: "1px solid rgba(26,26,46,0.18)", paddingBottom: 1, transition: "color 0.2s, border-color 0.2s" }}
                      onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.color = NAVY; el.style.borderBottomColor = "rgba(26,26,46,0.5)"; }}
                      onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.color = "rgba(26,26,46,0.5)"; el.style.borderBottomColor = "rgba(26,26,46,0.18)"; }}>
                      {content.secondary} <ArrowUpRight size={13} />
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Trust badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                {[
                  { icon: Shield, label: "100% Insured Cargo" },
                  { icon: TrendingUp, label: "30% Avg Cost Saving" },
                  { icon: CheckCircle, label: "98.4% Match Rate" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <Icon size={13} color={TEAL} />
                    <span style={{ fontSize: 12.5, color: MUTED, fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT — clean card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 20, padding: "36px 32px", boxShadow: "0 20px 60px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: MUTED, marginBottom: 5 }}>Instant Quote</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: NAVY, letterSpacing: "-0.5px" }}>Get a Price in 30s</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 11px", background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.3)", borderRadius: 100 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: TEAL, display: "inline-block" }} />
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: TEAL }}>Live</span>
                  </div>
                </div>

                {/* Form */}
                <form style={{ display: "flex", flexDirection: "column", gap: 13 }} onSubmit={e => e.preventDefault()}>
                  {[
                    { label: "Pickup City", placeholder: "e.g. Mumbai, MH" },
                    { label: "Drop City",   placeholder: "e.g. Delhi, NCR"  },
                  ].map(f => (
                    <div key={f.label}>
                      <label style={{ display: "block", fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: MUTED, marginBottom: 6 }}>{f.label}</label>
                      <div style={{ position: "relative" }}>
                        <MapPin size={13} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(26,26,46,0.25)", pointerEvents: "none" }} />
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

                <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#16A34A" }} />
                  <span style={{ fontSize: 12, color: MUTED }}>
                    Avg. quote in <strong style={{ color: NAVY }}>28 seconds</strong> · No commitment
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PARTNER LOGO BAR ──────────────────────────────────────────── */}
      <section style={{ borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)", background: "#fff", padding: "28px 0", overflow: "hidden" }}>
        <div style={{ marginBottom: 14, textAlign: "center", fontSize: 9.5, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(26,26,46,0.3)" }}>
          Trusted by India's largest enterprises
        </div>
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)" }}>
          <div className="ticker-track" style={{ display: "flex", gap: 64, whiteSpace: "nowrap", width: "fit-content" }}>
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                <div style={{ width: 20, height: 20, borderRadius: 5, background: "rgba(0,0,0,0.07)" }} />
                <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.05em", color: "rgba(26,26,46,0.22)", fontVariant: "all-small-caps" }}>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────── */}
      <section style={{ padding: "72px 48px", maxWidth: 1280, margin: "0 auto", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 0 }}>
          {[
            { value: 50000, suffix: "+", label: "Trucks on Platform" },
            { value: 800,   suffix: "",  label: "Cities Connected"   },
            { value: 2,     suffix: "M+",label: "Tons Moved / Month" },
            { value: 4,     suffix: "hr",label: "Avg Match Time"     },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              style={{ padding: "0 32px", borderRight: i < 3 ? "1px solid rgba(0,0,0,0.07)" : "none" }}>
              <Stat {...s} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ──────────────────────────────────────────────── */}
      <section style={{ background: "#fff", borderTop: "1px solid rgba(0,0,0,0.06)", borderBottom: "1px solid rgba(0,0,0,0.06)", padding: "80px 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 56 }}>
            <span className="chip" style={{ marginBottom: 14, display: "inline-flex" }}>HOW IT WORKS</span>
            <h2 style={{ fontSize: "clamp(28px,3vw,44px)", fontWeight: 800, letterSpacing: "-1.5px", color: NAVY, marginTop: 12, maxWidth: 460 }}>
              Post to delivery,<br />in four hours flat.
            </h2>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 1, background: "rgba(0,0,0,0.07)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, overflow: "hidden" }}>
            {[
              { icon: Package, step: "01", title: "Post Your Load",   desc: "Enter pickup, drop, load type and weight. Get market pricing instantly — no calls, no back-and-forth." },
              { icon: Zap,     step: "02", title: "Get Matched",      desc: "Our algorithm pairs you with the nearest verified carrier. Typical match time is under four hours." },
              { icon: MapPin,  step: "03", title: "Track Live",       desc: "Real-time GPS, digital proof of delivery, and milestone alerts delivered straight to your phone." },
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

      {/* ── SERVICES ──────────────────────────────────────────────────── */}
      <section style={{ padding: "80px 48px", maxWidth: 1280, margin: "0 auto", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 44 }}>
          <div>
            <span className="chip" style={{ marginBottom: 14, display: "inline-flex" }}>SOLUTIONS</span>
            <h2 style={{ fontSize: "clamp(26px,2.8vw,40px)", fontWeight: 800, letterSpacing: "-1px", color: NAVY, marginTop: 12 }}>
              The right vehicle<br />for every load.
            </h2>
          </div>
          <Link href="/services" style={{ textDecoration: "none" }}>
            <span style={{ fontSize: 13.5, fontWeight: 500, color: MUTED, borderBottom: "1px solid rgba(26,26,46,0.18)", paddingBottom: 1, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
              All services <ArrowUpRight size={13} />
            </span>
          </Link>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {[
            { icon: Package,              abbr: "FTL",  title: "Full Truckload",  desc: "Dedicated truck, direct route, fastest transit. Ideal for 10+ tonnes." },
            { icon: Clock,                abbr: "PTL",  title: "Part Truckload",  desc: "Pay only for the space you use. Hub-and-spoke network, 1–10 tonnes." },
            { icon: ThermometerSnowflake, abbr: "COLD", title: "Cold Chain",      desc: "−20°C to +25°C refrigerated transit for pharma, dairy, and fresh produce." },
            { icon: Zap,                  abbr: "EXP",  title: "Express Relay",   desc: "Team-driver relay for non-stop 24-hour guaranteed door-to-door delivery." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "28px 24px", height: "100%", transition: "box-shadow 0.25s ease, transform 0.25s ease", cursor: "pointer" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.09)"; el.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = "none"; el.style.transform = "translateY(0)"; }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 11, border: "1px solid rgba(0,0,0,0.07)", background: "#FAFAFB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <s.icon size={19} color={NAVY} strokeWidth={1.8} />
                  </div>
                  <span style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: "0.1em", color: TEAL, background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.25)", borderRadius: 100, padding: "3px 9px" }}>{s.abbr}</span>
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, color: NAVY, marginBottom: 9, letterSpacing: "-0.2px" }}>{s.title}</h3>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: BODY }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIAL / CTA BAR ─────────────────────────────────────── */}
      <section style={{ background: NAVY, padding: "72px 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: TEAL, marginBottom: 20 }}>Customer Story</div>
            <blockquote style={{ fontSize: "clamp(20px,2.2vw,28px)", fontWeight: 600, lineHeight: 1.45, color: "rgba(255,255,255,0.9)", fontStyle: "italic", marginBottom: 24, letterSpacing: "-0.5px" }}>
              "FreightFlow cut our logistics cost by 28% in the first quarter. The match times are genuinely astonishing."
            </blockquote>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>Aditya Singhania</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 3 }}>Head of Supply Chain, Mahindra Retail</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} style={{ textAlign: "right" }}>
            <h2 style={{ fontSize: "clamp(28px,3vw,44px)", fontWeight: 800, letterSpacing: "-1.5px", color: "#fff", marginBottom: 20, lineHeight: 1.1 }}>
              Ready to move<br />smarter?
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 32, lineHeight: 1.65 }}>
              Join 10,000+ shippers and carriers already on the platform.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <Link href="/quote" style={{ textDecoration: "none" }}>
                <button style={{ padding: "13px 28px", background: "#fff", color: NAVY, border: "none", borderRadius: 100, fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 7, transition: "all 0.2s ease", boxShadow: "0 4px 20px rgba(0,0,0,0.25)" }}>
                  Post a Load <ArrowRight size={14} />
                </button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <button style={{ padding: "13px 24px", background: "transparent", color: "rgba(255,255,255,0.6)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 100, fontWeight: 500, fontSize: 14, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s ease" }}>
                  Talk to Sales
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
          .services-grid { grid-template-columns: repeat(2,1fr) !important; }
          .cta-grid { grid-template-columns: 1fr !important; text-align: left !important; }
        }
      `}</style>
    </div>
  );
}

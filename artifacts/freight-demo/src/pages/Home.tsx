import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Package, Zap, MapPin, ThermometerSnowflake, Clock, Building2, TrendingUp, Shield, Star } from "lucide-react";
import { Link } from "wouter";

/* ── live dispatch feed ───────────────────────────────────────── */
const LIVE_EVENTS = [
  { city: "Mumbai → Delhi", type: "FTL", kg: "18,400 kg", time: "2m ago", color: "#818CF8", glow: "rgba(129,140,248,0.5)" },
  { city: "Chennai → Pune", type: "Cold Chain", kg: "6,200 kg", time: "5m ago", color: "#14D9C4", glow: "rgba(20,217,196,0.5)" },
  { city: "Kolkata → Hyderabad", type: "Express", kg: "3,800 kg", time: "8m ago", color: "#FBB040", glow: "rgba(251,176,64,0.5)" },
  { city: "Bengaluru → Ahmedabad", type: "PTL", kg: "9,100 kg", time: "12m ago", color: "#818CF8", glow: "rgba(129,140,248,0.5)" },
  { city: "Jaipur → Nagpur", type: "FTL", kg: "22,000 kg", time: "16m ago", color: "#14D9C4", glow: "rgba(20,217,196,0.5)" },
];

function LiveTag({ event }: { event: typeof LIVE_EVENTS[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 28, scale: 0.88 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 28, scale: 0.88 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "10px 15px",
        /* Liquid glass notification pill */
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(40px) saturate(240%)",
        WebkitBackdropFilter: "blur(40px) saturate(240%)",
        borderTop: "1px solid rgba(255,255,255,0.5)",
        borderLeft: "1px solid rgba(255,255,255,0.22)",
        borderRight: "1px solid rgba(255,255,255,0.08)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        borderRadius: 14,
        boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.6), 0 4px 20px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.04)`,
        pointerEvents: "none",
        minWidth: 210,
      }}
    >
      <div style={{
        width: 8, height: 8, borderRadius: "50%",
        background: event.color,
        boxShadow: `0 0 10px ${event.glow}`,
        flexShrink: 0,
        animation: "ping 2s ease-in-out infinite",
      }} />
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "rgba(255,255,255,0.92)", lineHeight: 1.3 }}>{event.city}</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.42)", marginTop: 1 }}>{event.type} · {event.kg} · {event.time}</div>
      </div>
    </motion.div>
  );
}

/* ── count-up hook ─────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1800) {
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
          const ease = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(ease * target));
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

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { val, nodeRef } = useCountUp(value);
  return (
    <div ref={nodeRef} style={{ textAlign: "center" }}>
      <div style={{ fontSize: 38, fontWeight: 900, color: "white", letterSpacing: "-1.5px", lineHeight: 1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ marginTop: 8, fontSize: 11.5, fontWeight: 600, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const [mode, setMode] = useState<"shipper" | "carrier">("shipper");
  const [visibleIdx, setVisibleIdx] = useState([0, 1]);

  /* mouse parallax */
  const heroRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sX = useSpring(rawX, { stiffness: 55, damping: 18 });
  const sY = useSpring(rawY, { stiffness: 55, damping: 18 });
  const cardRotY  = useTransform(sX, [-0.5, 0.5], [-7, 7]);
  const cardRotX  = useTransform(sY, [-0.5, 0.5], [4, -4]);
  const cardTX    = useTransform(sX, [-0.5, 0.5], [-14, 14]);
  const cardTY    = useTransform(sY, [-0.5, 0.5], [-9, 9]);
  const tagTX     = useTransform(sX, [-0.5, 0.5], [10, -10]);
  const tagTY     = useTransform(sY, [-0.5, 0.5], [7, -7]);
  const badgeTX   = useTransform(sX, [-0.5, 0.5], [7, -7]);
  const badgeTY   = useTransform(sY, [-0.5, 0.5], [4, -4]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onMouseLeave = () => { rawX.set(0); rawY.set(0); };

  /* cycle live events */
  useEffect(() => {
    const id = setInterval(() => {
      setVisibleIdx(prev => {
        const next = (Math.max(...prev) + 1) % LIVE_EVENTS.length;
        return [prev[1], next];
      });
    }, 3800);
    return () => clearInterval(id);
  }, []);

  const content = mode === "shipper"
    ? { badge: "FOR SHIPPERS", h1: "Move More.", h2: "Waste Less.", sub: "India's fastest full-truckload marketplace. 50,000 trucks across 800 cities. Average match time: 4 hours.", cta: "Post a Load", ctaHref: "/quote" }
    : { badge: "FOR CARRIERS", h1: "List Your Truck.", h2: "Earn More.", sub: "Join 50,000 truck owners already earning 30% more with guaranteed load matching and instant digital payments.", cta: "Register Fleet", ctaHref: "/contact" };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="hero-section"
        style={{
          minHeight: "calc(100vh - 80px)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 56,
          alignItems: "center",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "60px 40px 80px",
          width: "100%",
        }}
      >
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Toggle */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", gap: 8, marginBottom: 36 }}
          >
            {(["shipper", "carrier"] as const).map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  padding: "7px 18px",
                  borderRadius: 100,
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.25s ease",
                  ...(mode === m ? {
                    background: "rgba(99,102,241,0.18)",
                    borderTop: "1px solid rgba(129,140,248,0.6)",
                    borderLeft: "1px solid rgba(129,140,248,0.3)",
                    borderRight: "1px solid rgba(129,140,248,0.12)",
                    borderBottom: "1px solid rgba(129,140,248,0.06)",
                    color: "#A5B4FC",
                    boxShadow: "inset 0 1px 0 rgba(165,180,252,0.3), 0 0 20px rgba(99,102,241,0.2)",
                  } : {
                    background: "rgba(255,255,255,0.04)",
                    borderTop: "1px solid rgba(255,255,255,0.22)",
                    borderLeft: "1px solid rgba(255,255,255,0.1)",
                    borderRight: "1px solid rgba(255,255,255,0.06)",
                    borderBottom: "1px solid rgba(255,255,255,0.04)",
                    color: "rgba(255,255,255,0.38)",
                  }),
                }}
              >
                {m === "shipper" ? "I Need a Truck" : "I Have a Truck"}
              </button>
            ))}
          </motion.div>

          {/* Badge */}
          <AnimatePresence mode="wait">
            <motion.div key={mode + "b"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} style={{ marginBottom: 18 }}>
              <span className="chip"><span className="pulse-dot" />{content.badge}</span>
            </motion.div>
          </AnimatePresence>

          {/* Headline */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={mode + "h"}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.42, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ fontSize: "clamp(46px, 5.5vw, 80px)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-2.5px", color: "white", marginBottom: 22 }}
            >
              {content.h1}<br />
              <span className="text-gradient-blue">{content.h2}</span>
            </motion.h1>
          </AnimatePresence>

          {/* Sub */}
          <AnimatePresence mode="wait">
            <motion.p
              key={mode + "s"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.38, delay: 0.07 }}
              style={{ fontSize: 17, lineHeight: 1.7, color: "rgba(255,255,255,0.46)", maxWidth: 470, marginBottom: 38 }}
            >
              {content.sub}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode + "c"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.36, delay: 0.12 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 40 }}
            >
              <Link href={content.ctaHref} style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ fontSize: 16, padding: "14px 34px" }}>
                  {content.cta} <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/track" style={{ textDecoration: "none" }}>
                <button className="btn-glass" style={{ fontSize: 15, padding: "13px 26px" }}>
                  Track Shipment
                </button>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Trust micro-row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} style={{ display: "flex", gap: 22, alignItems: "center" }}>
            {[{ icon: Shield, label: "Insured Cargo" }, { icon: Star, label: "4.9 / 5 Rating" }, { icon: TrendingUp, label: "30% Cost Saving" }].map(({ icon: I, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <I size={13} color="rgba(165,180,252,0.75)" />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — 3-D parallax card */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
          {/* ambient glow under card */}
          <div style={{
            position: "absolute", width: 420, height: 420, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.28) 0%, transparent 70%)",
            filter: "blur(55px)", pointerEvents: "none", zIndex: 0,
          }} />

          {/* The Liquid Glass Quote Card */}
          <motion.div
            style={{ width: "100%", maxWidth: 460, rotateY: cardRotY, rotateX: cardRotX, x: cardTX, y: cardTY, zIndex: 2, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.9, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* This div gets the liquid-strong class for full iOS-glass treatment */}
            <div className="liquid-strong" style={{ padding: 36 }}>
              {/* Card header */}
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
                <div>
                  <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.38)", marginBottom: 6 }}>
                    Instant Quote
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "white", letterSpacing: "-0.5px" }}>
                    Get a Price in 30s
                  </div>
                </div>
                {/* Icon badge */}
                <div style={{
                  width: 46, height: 46, borderRadius: 13, flexShrink: 0,
                  background: "rgba(99,102,241,0.18)",
                  borderTop: "1px solid rgba(129,140,248,0.55)",
                  borderLeft: "1px solid rgba(129,140,248,0.25)",
                  borderRight: "1px solid rgba(129,140,248,0.1)",
                  borderBottom: "1px solid rgba(129,140,248,0.06)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: "inset 0 1px 0 rgba(165,180,252,0.35), 0 4px 16px rgba(99,102,241,0.2)",
                }}>
                  <Zap size={20} color="#A5B4FC" />
                </div>
              </div>

              {/* Form */}
              <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={e => e.preventDefault()}>
                {/* Origin */}
                <div>
                  <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.38)", marginBottom: 7 }}>
                    Pickup City
                  </label>
                  <div style={{ position: "relative" }}>
                    <MapPin size={14} style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.28)", pointerEvents: "none" }} />
                    <input type="text" placeholder="e.g. Mumbai, MH" className="glass-input" />
                  </div>
                </div>

                {/* Destination */}
                <div>
                  <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.38)", marginBottom: 7 }}>
                    Drop City
                  </label>
                  <div style={{ position: "relative" }}>
                    <MapPin size={14} style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.28)", pointerEvents: "none" }} />
                    <input type="text" placeholder="e.g. Delhi, DL" className="glass-input" />
                  </div>
                </div>

                {/* Load Type */}
                <div>
                  <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.38)", marginBottom: 7 }}>
                    Load Type
                  </label>
                  <div style={{ position: "relative" }}>
                    <select className="glass-select">
                      <option value="ftl">Full Truckload (FTL)</option>
                      <option value="ptl">Part Truckload (PTL)</option>
                      <option value="cold">Cold Chain</option>
                      <option value="express">Express Delivery</option>
                    </select>
                    <div style={{ position: "absolute", right: 15, top: "50%", transform: "translateY(-50%)", fontSize: 10, color: "rgba(255,255,255,0.35)", pointerEvents: "none" }}>▼</div>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: 8, padding: "15px 24px", fontSize: 16, width: "100%", justifyContent: "center" }}>
                  Get Instant Quote <ArrowRight size={17} />
                </button>
              </form>

              {/* Footer note */}
              <div style={{ marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 6px rgba(34,197,94,0.8)", flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.38)" }}>
                  Avg. quote in <strong style={{ color: "rgba(255,255,255,0.65)" }}>28 seconds</strong> · No commitment
                </span>
              </div>
            </div>
          </motion.div>

          {/* Live dispatch tags — float top-right with parallax */}
          <motion.div
            style={{ position: "absolute", right: -24, top: "8%", display: "flex", flexDirection: "column", gap: 8, zIndex: 10, x: tagTX, y: tagTY, pointerEvents: "none" }}
          >
            <AnimatePresence>
              {visibleIdx.map(i => <LiveTag key={i} event={LIVE_EVENTS[i]} />)}
            </AnimatePresence>
          </motion.div>

          {/* Match rate badge — bottom-left */}
          <motion.div
            style={{ position: "absolute", left: -24, bottom: "10%", zIndex: 10, x: badgeTX, y: badgeTY }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div style={{
              padding: "14px 18px",
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(40px) saturate(260%)",
              WebkitBackdropFilter: "blur(40px) saturate(260%)",
              borderTop: "1px solid rgba(255,255,255,0.5)",
              borderLeft: "1px solid rgba(255,255,255,0.22)",
              borderRight: "1px solid rgba(255,255,255,0.08)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              borderRadius: 16,
              boxShadow: "inset 0 1.5px 0 rgba(255,255,255,0.55), 0 8px 30px rgba(0,0,0,0.3)",
            }}>
              <div style={{ fontSize: 10.5, color: "rgba(20,217,196,0.85)", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Match Rate</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: "white", letterSpacing: "-1.5px", lineHeight: 1 }}>
                98.4<span style={{ fontSize: 15, color: "rgba(255,255,255,0.4)" }}>%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────────────── */}
      <section style={{
        background: "rgba(255,255,255,0.025)",
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "44px 40px",
      }}>
        <div className="stats-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          <StatCounter value={50000} suffix="+" label="Trucks on Platform" />
          <StatCounter value={800} suffix="" label="Cities Covered" />
          <StatCounter value={2} suffix="M+" label="Tons Moved" />
          <StatCounter value={4} suffix="hr" label="Avg Match Time" />
        </div>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────── */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>HOW IT WORKS</span>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 46px)", fontWeight: 900, letterSpacing: "-1.5px", color: "white", marginTop: 14 }}>
            Post to delivery,<br /><span className="text-gradient-blue">in four hours flat.</span>
          </h2>
        </motion.div>

        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, position: "relative" }}>
          <div className="connect-line" style={{ position: "absolute", top: 52, left: "16%", right: "16%", height: 1, background: "linear-gradient(90deg, transparent, rgba(129,140,248,0.35), rgba(20,217,196,0.35), transparent)", pointerEvents: "none" }} />
          {[
            { icon: Package, step: "01", title: "Post Your Load", desc: "Enter pickup, drop, load type and weight. Market pricing is instant — no calls, no waiting." },
            { icon: Zap,     step: "02", title: "Get Matched",    desc: "Our algorithm pairs you with the nearest verified carrier. Typical match: under 4 hours." },
            { icon: MapPin,  step: "03", title: "Track Live",     desc: "Real-time GPS, digital proof of delivery, and milestone alerts straight to your phone." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.13 }}>
              <div className="liquid liquid-shimmer liquid-hover" style={{ padding: 32, height: "100%", borderRadius: 20 }}>
                <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em", color: "rgba(129,140,248,0.65)", marginBottom: 18, textTransform: "uppercase" }}>Step {s.step}</div>
                <div style={{ width: 50, height: 50, borderRadius: 13, background: "rgba(99,102,241,0.15)", borderTop: "1px solid rgba(129,140,248,0.4)", borderLeft: "1px solid rgba(129,140,248,0.18)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: "inset 0 1px 0 rgba(165,180,252,0.3)" }}>
                  <s.icon size={22} color="#A5B4FC" />
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: "white", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.72, color: "rgba(255,255,255,0.42)" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 100px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: "clamp(26px, 3vw, 42px)", fontWeight: 900, letterSpacing: "-1px", color: "white" }}>
            Solutions for every load type
          </h2>
          <p style={{ marginTop: 10, fontSize: 16, color: "rgba(255,255,255,0.38)" }}>
            FTL, PTL, refrigerated, or time-critical — one platform handles it all.
          </p>
        </motion.div>

        <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {[
            { icon: Building2, title: "Full Truckload", abbr: "FTL", desc: "Dedicated truck, one shipper, direct route. Best for 10+ tonnes.", color: "#A5B4FC", bg: "rgba(99,102,241,0.14)", border: "rgba(129,140,248,0.3)" },
            { icon: Package, title: "Part Truckload", abbr: "PTL", desc: "Share space, share cost. Ideal for 1–10 tonne shipments.", color: "#5EEAD4", bg: "rgba(20,184,166,0.14)", border: "rgba(20,184,166,0.3)" },
            { icon: ThermometerSnowflake, title: "Cold Chain", abbr: "COLD", desc: "Temperature-controlled for pharma, dairy, and fresh produce.", color: "#93C5FD", bg: "rgba(59,130,246,0.14)", border: "rgba(96,165,250,0.3)" },
            { icon: Clock, title: "Express", abbr: "EXP", desc: "Team-driver relay for 24-hour guaranteed door-to-door.", color: "#FCD34D", bg: "rgba(245,158,11,0.14)", border: "rgba(251,191,36,0.3)" },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <div className="liquid liquid-shimmer liquid-hover" style={{ padding: 28, height: "100%", borderRadius: 20, position: "relative", overflow: "hidden" }}>
                {/* corner glow */}
                <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: s.bg, filter: "blur(24px)", opacity: 0.7, pointerEvents: "none" }} />
                <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, borderTop: `1px solid ${s.border}`, borderLeft: `1px solid ${s.border}55`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, boxShadow: `inset 0 1px 0 ${s.border}88` }}>
                  <s.icon size={20} color={s.color} />
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "white" }}>{s.title}</h3>
                  <span style={{ fontSize: 9.5, fontWeight: 800, color: s.color, letterSpacing: "0.1em" }}>{s.abbr}</span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: "rgba(255,255,255,0.42)" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── LOGOS TICKER ────────────────────────────────────────── */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "34px 0", overflow: "hidden" }}>
        <div style={{ marginBottom: 18, textAlign: "center", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
          Trusted by India's Largest Enterprises
        </div>
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, black 14%, black 86%, transparent)" }}>
          <div className="ticker-track" style={{ display: "flex", gap: 72, whiteSpace: "nowrap", width: "fit-content" }}>
            {["TATA STEEL","RELIANCE","MAHINDRA","ASIAN PAINTS","ITC","DABUR","TATA STEEL","RELIANCE","MAHINDRA","ASIAN PAINTS","ITC","DABUR"].map((l, i) => (
              <span key={i} style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.5px", color: "rgba(255,255,255,0.15)", flexShrink: 0 }}>{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER CTA ──────────────────────────────────────────── */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="liquid-strong" style={{ padding: "76px 52px", textAlign: "center", position: "relative" }}>
            {/* ambient glow */}
            <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 640, height: 320, background: "radial-gradient(ellipse, rgba(99,102,241,0.22) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
            <span className="chip" style={{ marginBottom: 20, display: "inline-flex" }}>GET STARTED</span>
            <h2 style={{ fontSize: "clamp(30px, 4vw, 58px)", fontWeight: 900, letterSpacing: "-2px", color: "white", marginBottom: 16, marginTop: 14 }}>
              Ready to ship smarter?
            </h2>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", maxWidth: 480, margin: "0 auto 44px" }}>
              Join thousands of businesses moving goods across India with zero wasted capacity.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/quote" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ fontSize: 16, padding: "15px 38px" }}>
                  Post a Load <ArrowRight size={17} />
                </button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <button className="btn-amber" style={{ fontSize: 16, padding: "15px 38px" }}>
                  Become a Carrier
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .hero-section { grid-template-columns: 1fr !important; padding: 40px 20px 60px !important; }
          .steps-grid { grid-template-columns: 1fr !important; }
          .connect-line { display: none; }
          .services-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 540px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @keyframes ping {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}

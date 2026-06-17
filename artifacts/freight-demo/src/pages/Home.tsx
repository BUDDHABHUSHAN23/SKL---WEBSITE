import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Package, Zap, MapPin, ThermometerSnowflake, Clock, Building2, TrendingUp, Shield, Star } from "lucide-react";
import { Link } from "wouter";

const C = {
  text: "#0A0B14",
  textMid: "rgba(10,11,20,0.55)",
  textLow: "rgba(10,11,20,0.38)",
  textLowest: "rgba(10,11,20,0.28)",
};

/* ── live dispatch feed ───────────────────────────────────────── */
const LIVE_EVENTS = [
  { city: "Mumbai → Delhi",        type: "FTL",        kg: "18,400 kg", time: "2m ago",  color: "#6366F1", glow: "rgba(99,102,241,0.4)" },
  { city: "Chennai → Pune",        type: "Cold Chain", kg: "6,200 kg",  time: "5m ago",  color: "#0D9488", glow: "rgba(13,148,136,0.4)" },
  { city: "Kolkata → Hyderabad",   type: "Express",    kg: "3,800 kg",  time: "9m ago",  color: "#D97706", glow: "rgba(217,119,6,0.4)"  },
  { city: "Bengaluru → Ahmedabad", type: "PTL",        kg: "9,100 kg",  time: "13m ago", color: "#6366F1", glow: "rgba(99,102,241,0.4)" },
  { city: "Jaipur → Nagpur",       type: "FTL",        kg: "22,000 kg", time: "17m ago", color: "#0D9488", glow: "rgba(13,148,136,0.4)" },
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
        background: "rgba(255,255,255,0.7)",
        backdropFilter: "blur(40px) saturate(200%)",
        WebkitBackdropFilter: "blur(40px) saturate(200%)",
        borderTop: "1px solid rgba(255,255,255,0.98)",
        borderLeft: "1px solid rgba(255,255,255,0.75)",
        borderRight: "1px solid rgba(0,0,0,0.05)",
        borderBottom: "1px solid rgba(0,0,0,0.06)",
        borderRadius: 14,
        boxShadow: "inset 0 1.5px 0 rgba(255,255,255,1), 0 4px 16px rgba(0,0,0,0.07)",
        pointerEvents: "none",
        minWidth: 210,
      }}
    >
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: event.color, boxShadow: `0 0 10px ${event.glow}`, flexShrink: 0, animation: "ping 2s ease-in-out infinite" }} />
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{event.city}</div>
        <div style={{ fontSize: 11, color: C.textMid, marginTop: 1 }}>{event.type} · {event.kg} · {event.time}</div>
      </div>
    </motion.div>
  );
}

/* ── count-up ─────────────────────────────────────────────────── */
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

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { val, nodeRef } = useCountUp(value);
  return (
    <div ref={nodeRef} style={{ textAlign: "center" }}>
      <div style={{ fontSize: 38, fontWeight: 900, color: C.text, letterSpacing: "-1.5px", lineHeight: 1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ marginTop: 8, fontSize: 11.5, fontWeight: 600, color: C.textLow, textTransform: "uppercase", letterSpacing: "0.1em" }}>
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const [mode, setMode] = useState<"shipper" | "carrier">("shipper");
  const [visibleIdx, setVisibleIdx] = useState([0, 1]);

  const heroRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const sX = useSpring(rawX, { stiffness: 55, damping: 18 });
  const sY = useSpring(rawY, { stiffness: 55, damping: 18 });
  const cardRotY = useTransform(sX, [-0.5, 0.5], [-7, 7]);
  const cardRotX = useTransform(sY, [-0.5, 0.5], [4, -4]);
  const cardTX   = useTransform(sX, [-0.5, 0.5], [-14, 14]);
  const cardTY   = useTransform(sY, [-0.5, 0.5], [-9, 9]);
  const tagTX    = useTransform(sX, [-0.5, 0.5], [10, -10]);
  const tagTY    = useTransform(sY, [-0.5, 0.5], [7, -7]);
  const badgeTX  = useTransform(sX, [-0.5, 0.5], [7, -7]);
  const badgeTY  = useTransform(sY, [-0.5, 0.5], [4, -4]);

  const onMove  = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { rawX.set(0); rawY.set(0); };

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

      {/* HERO */}
      <section
        ref={heroRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="hero-section"
        style={{ minHeight: "calc(100vh - 80px)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center", maxWidth: 1280, margin: "0 auto", padding: "60px 40px 80px", width: "100%" }}
      >
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* Toggle */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ display: "flex", gap: 8, marginBottom: 36 }}>
            {(["shipper", "carrier"] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                padding: "7px 18px", borderRadius: 100, fontSize: 11.5, fontWeight: 700,
                letterSpacing: "0.07em", textTransform: "uppercase", cursor: "pointer", fontFamily: "inherit",
                transition: "all 0.25s ease",
                ...(mode === m ? {
                  background: "rgba(99,102,241,0.1)",
                  borderTop: "1px solid rgba(99,102,241,0.45)",
                  borderLeft: "1px solid rgba(99,102,241,0.25)",
                  borderRight: "1px solid rgba(99,102,241,0.1)",
                  borderBottom: "1px solid rgba(99,102,241,0.08)",
                  color: "#4F46E5",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 8px rgba(99,102,241,0.15)",
                } : {
                  background: "rgba(255,255,255,0.5)",
                  borderTop: "1px solid rgba(255,255,255,0.95)",
                  borderLeft: "1px solid rgba(255,255,255,0.7)",
                  borderRight: "1px solid rgba(0,0,0,0.05)",
                  borderBottom: "1px solid rgba(0,0,0,0.06)",
                  color: C.textLow,
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,1)",
                }),
              }}>
                {m === "shipper" ? "I Need a Truck" : "I Have a Truck"}
              </button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div key={mode + "b"} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} style={{ marginBottom: 18 }}>
              <span className="chip"><span className="pulse-dot" />{content.badge}</span>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.h1 key={mode + "h"} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.42, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ fontSize: "clamp(46px,5.5vw,80px)", fontWeight: 900, lineHeight: 1.04, letterSpacing: "-2.5px", color: C.text, marginBottom: 22 }}>
              {content.h1}<br />
              <span className="text-gradient-blue">{content.h2}</span>
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p key={mode + "s"} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.38, delay: 0.07 }}
              style={{ fontSize: 17, lineHeight: 1.7, color: C.textMid, maxWidth: 470, marginBottom: 38 }}>
              {content.sub}
            </motion.p>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div key={mode + "c"} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.36, delay: 0.12 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 40 }}>
              <Link href={content.ctaHref} style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ fontSize: 16, padding: "14px 34px" }}>{content.cta} <ArrowRight size={16} /></button>
              </Link>
              <Link href="/track" style={{ textDecoration: "none" }}>
                <button className="btn-glass" style={{ fontSize: 15, padding: "13px 26px" }}>Track Shipment</button>
              </Link>
            </motion.div>
          </AnimatePresence>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} style={{ display: "flex", gap: 22, alignItems: "center" }}>
            {[{ icon: Shield, label: "Insured Cargo" }, { icon: Star, label: "4.9 / 5 Rating" }, { icon: TrendingUp, label: "30% Cost Saving" }].map(({ icon: I, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <I size={13} color="rgba(99,102,241,0.7)" />
                <span style={{ fontSize: 12, color: C.textLow, fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT — parallax card */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
          {/* ambient glow */}
          <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", filter: "blur(50px)", pointerEvents: "none", zIndex: 0 }} />

          {/* Quote card */}
          <motion.div
            style={{ width: "100%", maxWidth: 460, rotateY: cardRotY, rotateX: cardRotX, x: cardTX, y: cardTY, zIndex: 2, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.9, y: 32 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="liquid-strong" style={{ padding: 36 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 28 }}>
                <div>
                  <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.textLow, marginBottom: 6 }}>Instant Quote</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.text, letterSpacing: "-0.5px" }}>Get a Price in 30s</div>
                </div>
                <div style={{ width: 46, height: 46, borderRadius: 13, flexShrink: 0, background: "rgba(99,102,241,0.1)", borderTop: "1px solid rgba(99,102,241,0.4)", borderLeft: "1px solid rgba(99,102,241,0.2)", borderRight: "1px solid rgba(0,0,0,0.04)", borderBottom: "1px solid rgba(0,0,0,0.05)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 8px rgba(99,102,241,0.15)" }}>
                  <Zap size={20} color="#6366F1" />
                </div>
              </div>

              <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={e => e.preventDefault()}>
                {[{ label: "Pickup City", placeholder: "e.g. Mumbai, MH" }, { label: "Drop City", placeholder: "e.g. Delhi, DL" }].map(f => (
                  <div key={f.label}>
                    <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.textLow, marginBottom: 7 }}>{f.label}</label>
                    <div style={{ position: "relative" }}>
                      <MapPin size={14} style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", color: C.textLowest, pointerEvents: "none" }} />
                      <input type="text" placeholder={f.placeholder} className="glass-input" />
                    </div>
                  </div>
                ))}

                <div>
                  <label style={{ display: "block", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.textLow, marginBottom: 7 }}>Load Type</label>
                  <div style={{ position: "relative" }}>
                    <select className="glass-select">
                      <option>Full Truckload (FTL)</option>
                      <option>Part Truckload (PTL)</option>
                      <option>Cold Chain</option>
                      <option>Express Delivery</option>
                    </select>
                    <div style={{ position: "absolute", right: 15, top: "50%", transform: "translateY(-50%)", fontSize: 10, color: C.textLow, pointerEvents: "none" }}>▼</div>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: 8, padding: "15px 24px", fontSize: 16, width: "100%", justifyContent: "center" }}>
                  Get Instant Quote <ArrowRight size={17} />
                </button>
              </form>

              <div style={{ marginTop: 20, paddingTop: 18, borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#16A34A", boxShadow: "0 0 6px rgba(22,163,74,0.5)", flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: C.textLow }}>
                  Avg. quote in <strong style={{ color: C.textMid }}>28 seconds</strong> · No commitment
                </span>
              </div>
            </div>
          </motion.div>

          {/* Live dispatch tags */}
          <motion.div style={{ position: "absolute", right: -24, top: "8%", display: "flex", flexDirection: "column", gap: 8, zIndex: 10, x: tagTX, y: tagTY, pointerEvents: "none" }}>
            <AnimatePresence>
              {visibleIdx.map(i => <LiveTag key={i} event={LIVE_EVENTS[i]} />)}
            </AnimatePresence>
          </motion.div>

          {/* Match rate badge */}
          <motion.div style={{ position: "absolute", left: -24, bottom: "10%", zIndex: 10, x: badgeTX, y: badgeTY }} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9 }}>
            <div style={{ padding: "14px 18px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(40px) saturate(200%)", WebkitBackdropFilter: "blur(40px) saturate(200%)", borderTop: "1px solid rgba(255,255,255,0.98)", borderLeft: "1px solid rgba(255,255,255,0.75)", borderRight: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.06)", borderRadius: 16, boxShadow: "inset 0 1.5px 0 rgba(255,255,255,1), 0 8px 28px rgba(0,0,0,0.08)" }}>
              <div style={{ fontSize: 10.5, color: "#0D9488", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Match Rate</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: C.text, letterSpacing: "-1.5px", lineHeight: 1 }}>
                98.4<span style={{ fontSize: 15, color: C.textLow }}>%</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "rgba(255,255,255,0.5)", backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)", borderTop: "1px solid rgba(255,255,255,0.9)", borderBottom: "1px solid rgba(0,0,0,0.05)", padding: "44px 40px" }}>
        <div className="stats-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          <StatCounter value={50000} suffix="+" label="Trucks on Platform" />
          <StatCounter value={800} suffix="" label="Cities Covered" />
          <StatCounter value={2} suffix="M+" label="Tons Moved" />
          <StatCounter value={4} suffix="hr" label="Avg Match Time" />
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>HOW IT WORKS</span>
          <h2 style={{ fontSize: "clamp(28px,3vw,46px)", fontWeight: 900, letterSpacing: "-1.5px", color: C.text, marginTop: 14 }}>
            Post to delivery,<br /><span className="text-gradient-blue">in four hours flat.</span>
          </h2>
        </motion.div>

        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, position: "relative" }}>
          <div className="connect-line" style={{ position: "absolute", top: 52, left: "16%", right: "16%", height: 1, background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.2), rgba(13,148,136,0.2), transparent)", pointerEvents: "none" }} />
          {[
            { icon: Package, step: "01", title: "Post Your Load",  desc: "Enter pickup, drop, load type and weight. Get market pricing instantly — no calls, no waiting." },
            { icon: Zap,     step: "02", title: "Get Matched",     desc: "Our algorithm pairs you with the nearest verified carrier. Typical match: under 4 hours." },
            { icon: MapPin,  step: "03", title: "Track Live",      desc: "Real-time GPS, digital proof of delivery, and milestone alerts straight to your phone." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.13 }}>
              <div className="liquid liquid-shimmer liquid-hover" style={{ padding: 32, height: "100%", borderRadius: 20 }}>
                <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: "0.1em", color: "rgba(99,102,241,0.6)", marginBottom: 18, textTransform: "uppercase" }}>Step {s.step}</div>
                <div style={{ width: 50, height: 50, borderRadius: 13, background: "rgba(99,102,241,0.08)", borderTop: "1px solid rgba(99,102,241,0.3)", borderLeft: "1px solid rgba(99,102,241,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                  <s.icon size={22} color="#6366F1" />
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 700, color: C.text, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.72, color: C.textMid }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px 100px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: "clamp(26px,3vw,42px)", fontWeight: 900, letterSpacing: "-1px", color: C.text }}>Solutions for every load type</h2>
          <p style={{ marginTop: 10, fontSize: 16, color: C.textMid }}>FTL, PTL, refrigerated, or time-critical — one platform handles it all.</p>
        </motion.div>

        <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {[
            { icon: Building2,            title: "Full Truckload", abbr: "FTL",  desc: "Dedicated truck, one shipper, direct route. Best for 10+ tonnes.",           color: "#6366F1", bg: "rgba(99,102,241,0.08)",  border: "rgba(99,102,241,0.25)"  },
            { icon: Package,              title: "Part Truckload", abbr: "PTL",  desc: "Share space, share cost. Ideal for 1–10 tonne shipments.",                   color: "#0D9488", bg: "rgba(13,148,136,0.08)",  border: "rgba(13,148,136,0.25)"  },
            { icon: ThermometerSnowflake, title: "Cold Chain",     abbr: "COLD", desc: "Temperature-controlled for pharma, dairy, and fresh produce.",                color: "#2563EB", bg: "rgba(37,99,235,0.08)",   border: "rgba(37,99,235,0.25)"   },
            { icon: Clock,                title: "Express",        abbr: "EXP",  desc: "Team-driver relay for 24-hour guaranteed door-to-door.",                      color: "#D97706", bg: "rgba(217,119,6,0.08)",  border: "rgba(217,119,6,0.25)"   },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
              <div className="liquid liquid-shimmer liquid-hover" style={{ padding: 28, height: "100%", borderRadius: 20, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -20, right: -20, width: 120, height: 120, borderRadius: "50%", background: s.bg, filter: "blur(20px)", opacity: 0.8, pointerEvents: "none" }} />
                <div style={{ width: 44, height: 44, borderRadius: 12, background: s.bg, borderTop: `1px solid ${s.border}`, borderLeft: `1px solid ${s.border}88`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                  <s.icon size={20} color={s.color} />
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text }}>{s.title}</h3>
                  <span style={{ fontSize: 9.5, fontWeight: 800, color: s.color, letterSpacing: "0.1em" }}>{s.abbr}</span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.65, color: C.textMid }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LOGOS */}
      <section style={{ borderTop: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.05)", padding: "34px 0", overflow: "hidden", background: "rgba(255,255,255,0.4)" }}>
        <div style={{ marginBottom: 18, textAlign: "center", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: C.textLowest }}>
          Trusted by India's Largest Enterprises
        </div>
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent, black 14%, black 86%, transparent)" }}>
          <div className="ticker-track" style={{ display: "flex", gap: 72, whiteSpace: "nowrap", width: "fit-content" }}>
            {["TATA STEEL","RELIANCE","MAHINDRA","ASIAN PAINTS","ITC","DABUR","TATA STEEL","RELIANCE","MAHINDRA","ASIAN PAINTS","ITC","DABUR"].map((l, i) => (
              <span key={i} style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-0.5px", color: "rgba(0,0,0,0.15)", flexShrink: 0 }}>{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 40px", width: "100%" }}>
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="liquid-strong" style={{ padding: "76px 52px", textAlign: "center", position: "relative" }}>
            <div style={{ position: "absolute", top: "40%", left: "50%", transform: "translate(-50%,-50%)", width: 640, height: 320, background: "radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
            <span className="chip" style={{ marginBottom: 20, display: "inline-flex" }}>GET STARTED</span>
            <h2 style={{ fontSize: "clamp(30px,4vw,58px)", fontWeight: 900, letterSpacing: "-2px", color: C.text, marginBottom: 16, marginTop: 14 }}>
              Ready to ship smarter?
            </h2>
            <p style={{ fontSize: 18, color: C.textMid, maxWidth: 480, margin: "0 auto 44px" }}>
              Join thousands of businesses moving goods across India with zero wasted capacity.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/quote" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ fontSize: 16, padding: "15px 38px" }}>Post a Load <ArrowRight size={17} /></button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <button className="btn-amber" style={{ fontSize: 16, padding: "15px 38px" }}>Become a Carrier</button>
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

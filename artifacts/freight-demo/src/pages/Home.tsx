import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Package, Zap, MapPin, ThermometerSnowflake, Clock, Building2, TrendingUp, Shield, Star } from "lucide-react";
import { Link } from "wouter";

/* ── floating live-dispatch notifications ─────────────────── */
const LIVE_EVENTS = [
  { city: "Mumbai → Delhi", type: "FTL", kg: "18,400 kg", time: "2m ago", color: "#818CF8" },
  { city: "Chennai → Pune", type: "Cold Chain", kg: "6,200 kg", time: "5m ago", color: "#14B8A6" },
  { city: "Kolkata → Hyderabad", type: "Express", kg: "3,800 kg", time: "8m ago", color: "#F59E0B" },
  { city: "Bengaluru → Ahmedabad", type: "PTL", kg: "9,100 kg", time: "11m ago", color: "#818CF8" },
  { city: "Jaipur → Nagpur", type: "FTL", kg: "22,000 kg", time: "14m ago", color: "#14B8A6" },
];

function LiveNotification({ event, index }: { event: typeof LIVE_EVENTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 40, scale: 0.9 }}
      transition={{ delay: index * 0.15, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "10px 14px",
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 14,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      <div style={{
        width: 8, height: 8, borderRadius: "50%",
        background: event.color,
        boxShadow: `0 0 8px ${event.color}`,
        flexShrink: 0,
        animation: "ping 2s ease-in-out infinite",
      }} />
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.9)" }}>{event.city}</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{event.type} · {event.kg} · {event.time}</div>
      </div>
    </motion.div>
  );
}

/* ── count-up hook ───────────────────────────────────────── */
function useCountUp(target: number, duration = 1800) {
  const [val, setVal] = useState(0);
  const ref = useRef(false);
  const nodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !ref.current) {
        ref.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const ease = 1 - Math.pow(1 - t, 3);
          setVal(Math.round(ease * target));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { val, nodeRef };
}

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { val, nodeRef } = useCountUp(value);
  return (
    <div ref={nodeRef} style={{ textAlign: "center" }}>
      <div style={{ fontSize: 36, fontWeight: 800, color: "white", letterSpacing: "-1px", lineHeight: 1 }}>
        {val.toLocaleString()}{suffix}
      </div>
      <div style={{ marginTop: 6, fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
        {label}
      </div>
    </div>
  );
}

export default function Home() {
  const [mode, setMode] = useState<"shipper" | "carrier">("shipper");
  const [visibleEvents, setVisibleEvents] = useState<number[]>([0, 1]);

  /* mouse parallax */
  const heroRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 60, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 60, damping: 20 });
  const cardRotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);
  const cardRotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const cardTranslateX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const cardTranslateY = useTransform(springY, [-0.5, 0.5], [-8, 8]);
  const tagTranslateX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const tagTranslateY = useTransform(springY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  /* cycle live events */
  useEffect(() => {
    const id = setInterval(() => {
      setVisibleEvents(prev => {
        const next = (prev[prev.length - 1] + 1) % LIVE_EVENTS.length;
        return [...prev.slice(-2), next].filter((v, i, a) => a.indexOf(v) === i);
      });
    }, 3500);
    return () => clearInterval(id);
  }, []);

  const shipperContent = {
    badge: "FOR SHIPPERS",
    headline: ["Move More.", "Waste Less."],
    sub: "India's fastest full-truckload marketplace. 50,000 trucks, 800 cities, 4-hour average match time.",
    cta: "Post a Load",
    ctaLink: "/quote",
  };
  const carrierContent = {
    badge: "FOR CARRIERS",
    headline: ["List Your Truck.", "Earn More."],
    sub: "Join 50,000 truck owners already earning 30% more with FreightFlow's guaranteed load matching.",
    cta: "Register Your Fleet",
    ctaLink: "/contact",
  };
  const content = mode === "shipper" ? shipperContent : carrierContent;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          minHeight: "calc(100vh - 80px)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "center",
          maxWidth: 1280,
          margin: "0 auto",
          padding: "60px 32px 80px",
          position: "relative",
        }}
        className="hero-grid"
      >
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {/* Mode toggle */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: "flex", gap: 8, marginBottom: 32 }}
          >
            {(["shipper", "carrier"] as const).map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  padding: "7px 18px",
                  borderRadius: 100,
                  border: "1px solid",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.25s ease",
                  ...(mode === m
                    ? {
                        background: "rgba(99,102,241,0.2)",
                        borderColor: "rgba(99,102,241,0.5)",
                        color: "#818CF8",
                        boxShadow: "0 0 16px rgba(99,102,241,0.2)",
                      }
                    : {
                        background: "transparent",
                        borderColor: "rgba(255,255,255,0.1)",
                        color: "rgba(255,255,255,0.4)",
                      }),
                }}
              >
                {m === "shipper" ? "I Need a Truck" : "I Have a Truck"}
              </button>
            ))}
          </motion.div>

          {/* Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode + "-badge"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              style={{ marginBottom: 20 }}
            >
              <span className="chip">
                <span className="pulse-dot" />
                {content.badge}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Headline */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={mode + "-headline"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                fontSize: "clamp(44px, 5.5vw, 76px)",
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: "-2px",
                marginBottom: 24,
                color: "white",
              }}
            >
              {content.headline[0]}
              <br />
              <span className="text-gradient-blue">{content.headline[1]}</span>
            </motion.h1>
          </AnimatePresence>

          {/* Sub */}
          <AnimatePresence mode="wait">
            <motion.p
              key={mode + "-sub"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              style={{
                fontSize: 18,
                lineHeight: 1.65,
                color: "rgba(255,255,255,0.5)",
                maxWidth: 480,
                marginBottom: 40,
              }}
            >
              {content.sub}
            </motion.p>
          </AnimatePresence>

          {/* CTAs */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode + "-cta"}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}
            >
              <Link href={content.ctaLink} style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }}>
                  {content.cta}
                  <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/track" style={{ textDecoration: "none" }}>
                <button className="btn-glass" style={{ fontSize: 15 }}>
                  Track Shipment
                </button>
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            style={{ display: "flex", gap: 20, marginTop: 40, alignItems: "center" }}
          >
            {[
              { icon: Shield, label: "Insured Cargo" },
              { icon: Star, label: "4.9/5 Rating" },
              { icon: TrendingUp, label: "30% Cost Saving" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Icon size={14} color="rgba(129,140,248,0.8)" />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — parallax quote card + floating notifications */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
          {/* Glow behind card */}
          <div style={{
            position: "absolute",
            width: 400, height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
            zIndex: 0,
          }} />

          {/* Quote card with 3-D parallax */}
          <motion.div
            style={{
              width: "100%",
              maxWidth: 460,
              rotateY: cardRotateY,
              rotateX: cardRotateX,
              x: cardTranslateX,
              y: cardTranslateY,
              zIndex: 2,
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="glass-strong" style={{ padding: 32, position: "relative", overflow: "hidden" }}>
              {/* Card specular */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 1,
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                pointerEvents: "none",
              }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)",
                pointerEvents: "none", borderRadius: "inherit",
              }} />

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>
                    Instant Quote
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "white" }}>Get a Price in 30s</div>
                </div>
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(129,140,248,0.15))",
                  border: "1px solid rgba(99,102,241,0.3)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Zap size={20} color="#818CF8" />
                </div>
              </div>

              <form style={{ display: "flex", flexDirection: "column", gap: 14 }} onSubmit={e => e.preventDefault()}>
                {/* Origin */}
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>
                    Pickup City
                  </label>
                  <div style={{ position: "relative" }}>
                    <MapPin size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)", pointerEvents: "none" }} />
                    <input type="text" placeholder="e.g. Mumbai, MH" className="glass-input" />
                  </div>
                </div>

                {/* Destination */}
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>
                    Drop City
                  </label>
                  <div style={{ position: "relative" }}>
                    <MapPin size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.3)", pointerEvents: "none" }} />
                    <input type="text" placeholder="e.g. Delhi, DL" className="glass-input" />
                  </div>
                </div>

                {/* Load type */}
                <div>
                  <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>
                    Load Type
                  </label>
                  <div style={{ position: "relative" }}>
                    <select className="glass-select" style={{ paddingLeft: 16 }}>
                      <option value="ftl">Full Truckload (FTL)</option>
                      <option value="ptl">Part Truckload (PTL)</option>
                      <option value="cold">Cold Chain</option>
                      <option value="express">Express Delivery</option>
                    </select>
                    <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "rgba(255,255,255,0.4)", fontSize: 10 }}>▼</div>
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ marginTop: 6, padding: "15px 24px", fontSize: 16, width: "100%", justifyContent: "center" }}>
                  Get Instant Quote
                  <ArrowRight size={17} />
                </button>
              </form>

              {/* Avg time callout */}
              <div style={{
                marginTop: 18, paddingTop: 18,
                borderTop: "1px solid rgba(255,255,255,0.07)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 6px #22C55E" }} />
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Avg. quote in <strong style={{ color: "rgba(255,255,255,0.7)" }}>28 seconds</strong> · No commitment</span>
              </div>
            </div>
          </motion.div>

          {/* Floating live dispatch notifications */}
          <motion.div
            style={{
              position: "absolute",
              right: -16,
              top: "10%",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              zIndex: 10,
              x: tagTranslateX,
              y: tagTranslateY,
              pointerEvents: "none",
            }}
          >
            <AnimatePresence>
              {visibleEvents.map((idx) => (
                <LiveNotification key={idx} event={LIVE_EVENTS[idx]} index={0} />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Floating bottom-left tag */}
          <motion.div
            style={{
              position: "absolute",
              left: -20,
              bottom: "12%",
              zIndex: 10,
              x: useTransform(springX, [-0.5, 0.5], [8, -8]),
              y: useTransform(springY, [-0.5, 0.5], [4, -4]),
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div style={{
              padding: "12px 16px",
              background: "rgba(20,184,166,0.12)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(20,184,166,0.3)",
              borderRadius: 14,
              boxShadow: "0 4px 24px rgba(20,184,166,0.2), inset 0 1px 0 rgba(255,255,255,0.1)",
            }}>
              <div style={{ fontSize: 11, color: "rgba(20,184,166,0.8)", fontWeight: 700, letterSpacing: "0.05em", marginBottom: 2 }}>MATCH RATE</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "white", letterSpacing: "-1px", lineHeight: 1 }}>98.4<span style={{ fontSize: 16, color: "rgba(255,255,255,0.5)" }}>%</span></div>
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .hero-grid {
              grid-template-columns: 1fr !important;
              padding: 40px 20px 60px !important;
            }
          }
          @keyframes ping {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.3); }
          }
        `}</style>
      </section>

      {/* ── STATS STRIP ─────────────────────────────────────────── */}
      <section style={{
        background: "rgba(255,255,255,0.03)",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        padding: "40px 0",
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto", padding: "0 32px",
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24,
        }} className="stats-grid">
          <StatCounter value={50000} suffix="+" label="Trucks on Platform" />
          <StatCounter value={800} suffix="" label="Cities Covered" />
          <StatCounter value={2} suffix="M+" label="Tons Moved" />
          <StatCounter value={4} suffix="hr" label="Avg Match Time" />
        </div>
        <style>{`
          @media (max-width: 640px) {
            .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>
      </section>

      {/* ── HOW IT WORKS ────────────────────────────────────────── */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 32px", width: "100%" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>HOW IT WORKS</span>
          <h2 style={{ fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 800, letterSpacing: "-1px", color: "white", marginTop: 12 }}>
            From post to delivery,<br />
            <span className="text-gradient-blue">in four hours flat.</span>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, position: "relative" }} className="steps-grid">
          {/* connecting gradient line */}
          <div style={{
            position: "absolute", top: 52, left: "20%", right: "20%", height: 1,
            background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), rgba(129,140,248,0.4), transparent)",
            pointerEvents: "none",
          }} className="connect-line" />

          {[
            { icon: Package, step: "01", title: "Post Your Load", desc: "Enter pickup, drop, load type and weight. Get market pricing instantly — no phone calls, no waiting." },
            { icon: Zap, step: "02", title: "Get Matched Instantly", desc: "Our matching engine pairs you with the closest verified carrier. Average match time: 4 hours." },
            { icon: MapPin, step: "03", title: "Track to Delivery", desc: "Real-time GPS updates, digital POD, and automated milestone alerts straight to your phone." },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              <div className="glass glass-hover-streak" style={{ padding: 32, height: "100%", position: "relative", cursor: "default" }}>
                <div style={{
                  fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", color: "rgba(99,102,241,0.6)",
                  marginBottom: 20, textTransform: "uppercase",
                }}>Step {s.step}</div>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(129,140,248,0.1))",
                  border: "1px solid rgba(99,102,241,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 20,
                }}>
                  <s.icon size={24} color="#818CF8" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: "white", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.45)" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) {
            .steps-grid { grid-template-columns: 1fr !important; }
            .connect-line { display: none; }
          }
        `}</style>
      </section>

      {/* ── SERVICES ────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px 100px", width: "100%" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: 48 }}
        >
          <h2 style={{ fontSize: "clamp(26px, 3vw, 40px)", fontWeight: 800, letterSpacing: "-1px", color: "white" }}>
            Solutions for every load type
          </h2>
          <p style={{ marginTop: 12, fontSize: 16, color: "rgba(255,255,255,0.4)" }}>
            FTL, PTL, refrigerated, or time-critical — one platform handles it all.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }} className="services-grid">
          {[
            { icon: Building2, title: "Full Truckload", abbr: "FTL", desc: "Dedicated truck for a single shipper. Best for large volumes on direct routes.", color: "#818CF8", bg: "rgba(99,102,241,0.15)" },
            { icon: Package, title: "Part Truckload", abbr: "PTL", desc: "Share truck space with other shippers. Ideal for 1–10 tonne shipments.", color: "#14B8A6", bg: "rgba(20,184,166,0.15)" },
            { icon: ThermometerSnowflake, title: "Cold Chain", abbr: "COLD", desc: "Temperature-controlled logistics for pharma, dairy, and fresh produce.", color: "#60A5FA", bg: "rgba(96,165,250,0.15)" },
            { icon: Clock, title: "Express", abbr: "EXP", desc: "24-hour guaranteed delivery with team-drivers and priority routing.", color: "#F59E0B", bg: "rgba(245,158,11,0.15)" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
            >
              <div className="glass glass-hover-streak" style={{ padding: 28, height: "100%", position: "relative", overflow: "hidden", cursor: "pointer" }}>
                {/* background glow on hover handled by CSS */}
                <div style={{
                  position: "absolute", top: -20, right: -20,
                  width: 100, height: 100, borderRadius: "50%",
                  background: s.bg, filter: "blur(30px)", opacity: 0.6,
                  pointerEvents: "none",
                }} />
                <div style={{
                  width: 44, height: 44, borderRadius: 12,
                  background: s.bg, border: `1px solid ${s.color}33`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: 18,
                }}>
                  <s.icon size={20} color={s.color} />
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "white" }}>{s.title}</h3>
                  <span style={{ fontSize: 10, fontWeight: 800, color: s.color, letterSpacing: "0.08em" }}>{s.abbr}</span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.45)" }}>{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <style>{`
          @media (max-width: 900px) {
            .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
          @media (max-width: 500px) {
            .services-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── CLIENT LOGOS (ticker) ────────────────────────────────── */}
      <section style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "36px 0",
        overflow: "hidden",
      }}>
        <div style={{ marginBottom: 20, textAlign: "center", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
          Trusted by India's Largest Enterprises
        </div>
        <div style={{ overflow: "hidden", maskImage: "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)" }}>
          <div className="ticker-track" style={{ display: "flex", gap: 64, whiteSpace: "nowrap", width: "fit-content" }}>
            {["TATA STEEL", "RELIANCE", "MAHINDRA", "ASIAN PAINTS", "ITC", "DABUR", "TATA STEEL", "RELIANCE", "MAHINDRA", "ASIAN PAINTS", "ITC", "DABUR"].map((logo, i) => (
              <span key={i} style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.5px", color: "rgba(255,255,255,0.18)", flexShrink: 0 }}>
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────── */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 32px", width: "100%" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong"
          style={{ padding: "72px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}
        >
          {/* ambient glow */}
          <div style={{
            position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
            width: 600, height: 300,
            background: "radial-gradient(ellipse, rgba(99,102,241,0.2) 0%, transparent 70%)",
            filter: "blur(60px)", pointerEvents: "none",
          }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <span className="chip" style={{ marginBottom: 20, display: "inline-flex" }}>START TODAY</span>
            <h2 style={{ fontSize: "clamp(30px, 4vw, 56px)", fontWeight: 900, letterSpacing: "-2px", color: "white", marginBottom: 16, marginTop: 12 }}>
              Ready to ship smarter?
            </h2>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.45)", maxWidth: 500, margin: "0 auto 40px" }}>
              Join thousands of businesses moving goods across India with zero wasted capacity.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/quote" style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ fontSize: 16, padding: "15px 36px" }}>
                  Post a Load
                  <ArrowRight size={17} />
                </button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <button className="btn-amber" style={{ fontSize: 16, padding: "15px 36px" }}>
                  Become a Carrier
                </button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}

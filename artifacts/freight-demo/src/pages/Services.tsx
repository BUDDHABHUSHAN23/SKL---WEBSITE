import { Link } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Truck, Package, ThermometerSnowflake, Clock, ArrowRight, Radio } from "lucide-react";

const C = { text: "#0A0B14", mid: "rgba(10,11,20,0.55)", low: "rgba(10,11,20,0.38)", lowest: "rgba(10,11,20,0.28)" };

const SERVICES = [
  {
    id: "ftl", icon: Truck, color: "#6366F1", bg: "rgba(99,102,241,0.08)", border: "rgba(99,102,241,0.25)",
    title: "Full Truckload (FTL)",
    desc: "Dedicated vehicles for your exclusive use. Maximum security and fastest transit times with direct point-to-point delivery.",
    vehicles: "32ft Container, 24ft Trailer, 20ft Open",
    routes: "Pan-India coverage, 800+ cities",
    pricing: "Dynamic market pricing based on current lane demand.",
    tags: ["Dedicated Truck", "Direct Route", "24hr TAT"],
  },
  {
    id: "ptl", icon: Package, color: "#0D9488", bg: "rgba(13,148,136,0.08)", border: "rgba(13,148,136,0.25)",
    title: "Part Truckload (PTL)",
    desc: "Pay only for the space you use. Consolidated shipments optimized for cost with scheduled hub departures.",
    vehicles: "Hub-to-hub via 32ft MXL",
    routes: "Major metro corridors & Tier 2 connections",
    pricing: "Per kg / Per CFT fixed matrix pricing.",
    tags: ["Cost Efficient", "Shared Space", "Hub Network"],
  },
  {
    id: "cold", icon: ThermometerSnowflake, color: "#2563EB", bg: "rgba(37,99,235,0.08)", border: "rgba(37,99,235,0.25)",
    title: "Cold Chain",
    desc: "Temperature-controlled logistics for perishables and pharmaceuticals. Real-time temperature tracking with alerts.",
    vehicles: "Refrigerated 14ft to 32ft (−20°C to +25°C)",
    routes: "Specialized food & pharma corridors",
    pricing: "Premium lane rates with temp-adherence SLA.",
    tags: ["Temp Monitoring", "Pharma Grade", "FSSAI Compliant"],
  },
  {
    id: "express", icon: Clock, color: "#D97706", bg: "rgba(217,119,6,0.08)", border: "rgba(217,119,6,0.25)",
    title: "Express Delivery",
    desc: "Time-critical shipments with team drivers for non-stop transit. Guaranteed delivery windows with penalty-backed SLA.",
    vehicles: "Air suspension vehicles, Fast-track e-com vans",
    routes: "High-speed highway networks",
    pricing: "Premium fixed rate for guaranteed TAT.",
    tags: ["24hr Delivery", "Team Drivers", "SLA Backed"],
  },
];

function AccordionItem({ service, isOpen, onToggle }: { service: typeof SERVICES[0]; isOpen: boolean; onToggle: () => void }) {
  const Icon = service.icon;
  return (
    <div style={{ borderRadius: 20, overflow: "hidden", marginBottom: 12 }}>
      {/* Header */}
      <button
        onClick={onToggle}
        style={{
          width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "22px 28px", cursor: "pointer", border: "none", fontFamily: "inherit",
          background: isOpen ? "rgba(255,255,255,0.72)" : "rgba(255,255,255,0.62)",
          backdropFilter: "blur(56px) saturate(200%)",
          WebkitBackdropFilter: "blur(56px) saturate(200%)",
          borderTop: "1px solid rgba(255,255,255,0.98)",
          borderLeft: "1px solid rgba(255,255,255,0.78)",
          borderRight: "1px solid rgba(0,0,0,0.04)",
          borderBottom: isOpen ? "1px solid rgba(0,0,0,0.06)" : "1px solid rgba(0,0,0,0.04)",
          boxShadow: isOpen
            ? "inset 0 1.5px 0 rgba(255,255,255,1), 0 8px 32px rgba(0,0,0,0.09)"
            : "inset 0 1.5px 0 rgba(255,255,255,1), 0 4px 16px rgba(0,0,0,0.06)",
          transition: "all 0.3s ease",
          borderRadius: isOpen ? "20px 20px 0 0" : 20,
          textAlign: "left",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: service.bg, borderTop: `1px solid ${service.border}`, borderLeft: `1px solid ${service.border}88`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
            <Icon size={20} color={service.color} />
          </div>
          <div>
            <div style={{ fontSize: 19, fontWeight: 700, color: C.text }}>{service.title}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 5 }}>
              {service.tags.map(t => (
                <span key={t} style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", padding: "2px 8px", borderRadius: 100, background: service.bg, color: service.color, border: `1px solid ${service.border}` }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}
          style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.6)", borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,1)" }}>
          <ChevronDown size={16} color={C.mid} />
        </motion.div>
      </button>

      {/* Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ padding: "28px 28px 32px", background: "rgba(255,255,255,0.5)", backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)", borderTop: "none", borderLeft: "1px solid rgba(255,255,255,0.78)", borderRight: "1px solid rgba(0,0,0,0.04)", borderBottom: "1px solid rgba(0,0,0,0.06)", borderRadius: "0 0 20px 20px", boxShadow: "inset 0 -1px 0 rgba(255,255,255,0.5), 0 8px 24px rgba(0,0,0,0.06)" }}>
              <p style={{ fontSize: 16, lineHeight: 1.75, color: C.mid, marginBottom: 24 }}>{service.desc}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
                {[["Vehicles", service.vehicles], ["Routes", service.routes], ["Pricing Note", service.pricing]].map(([label, val]) => (
                  <div key={label} style={{ padding: "16px 18px", background: "rgba(255,255,255,0.6)", borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.04)", borderBottom: "1px solid rgba(0,0,0,0.05)", borderRadius: 13, boxShadow: "inset 0 1px 0 rgba(255,255,255,1)" }}>
                    <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.lowest, marginBottom: 7 }}>{label}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: C.text, lineHeight: 1.5 }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Services() {
  const [open, setOpen] = useState<string | null>("ftl");

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "60px 40px 100px", width: "100%" }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 64 }}>
        <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>OUR SERVICES</span>
        <h1 style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 900, letterSpacing: "-2px", color: C.text, marginTop: 14, marginBottom: 16 }}>
          Built for Every Load Type
        </h1>
        <p style={{ fontSize: 17, color: C.mid, maxWidth: 520, margin: "0 auto" }}>
          From single pallets to entire fleets, we have the network and capacity to move your goods efficiently.
        </p>
      </motion.div>

      {/* Accordion */}
      <div style={{ marginBottom: 64 }}>
        {SERVICES.map((s, i) => (
          <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <AccordionItem service={s} isOpen={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)} />
          </motion.div>
        ))}
      </div>

      {/* Mission control CTA */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="liquid-strong" style={{ padding: "56px 52px", position: "relative", overflow: "hidden" }}>
          {/* ambient */}
          <div style={{ position: "absolute", top: "-30%", right: "-10%", width: 400, height: 400, background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(99,102,241,0.1)", borderTop: "1px solid rgba(99,102,241,0.35)", borderLeft: "1px solid rgba(99,102,241,0.18)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
              <Radio size={22} color="#6366F1" />
            </div>
            <div>
              <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.lowest, marginBottom: 4 }}>24 / 7 Monitoring</div>
              <h2 style={{ fontSize: 26, fontWeight: 800, color: C.text, letterSpacing: "-0.5px" }}>Mission Control</h2>
            </div>
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: C.mid, maxWidth: 560, marginBottom: 32 }}>
            Our centralized control tower monitors every shipment 24/7. Predictive analytics route trucks away from weather events and traffic bottlenecks before they happen.
          </p>
          <Link href="/contact" style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ fontSize: 15, padding: "12px 28px" }}>
              Talk to an Expert <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

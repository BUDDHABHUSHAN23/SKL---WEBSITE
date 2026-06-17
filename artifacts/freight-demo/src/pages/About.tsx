import { motion } from "framer-motion";
import { Users, Zap, Globe, Award, ArrowRight, Quote } from "lucide-react";
import { Link } from "wouter";

const C = { text: "#0A0B14", mid: "rgba(10,11,20,0.55)", low: "rgba(10,11,20,0.38)", lowest: "rgba(10,11,20,0.28)" };

const TEAM = [
  { name: "Sarah Chen", role: "CEO & Co-founder", init: "SC", color: "#6366F1", bg: "rgba(99,102,241,0.1)" },
  { name: "Arjun Mehta", role: "CTO & Co-founder", init: "AM", color: "#0D9488", bg: "rgba(13,148,136,0.1)" },
  { name: "Priya Nair",  role: "VP Operations",   init: "PN", color: "#D97706", bg: "rgba(217,119,6,0.1)"  },
  { name: "Karan Bose",  role: "Head of Product",  init: "KB", color: "#2563EB", bg: "rgba(37,99,235,0.1)" },
];

const VALUES = [
  { icon: Zap,   title: "Velocity",     desc: "Speed in everything — from load matching to product shipping." },
  { icon: Globe, title: "Scale",        desc: "Built for Bharat: designed to work in 800 cities from day one." },
  { icon: Award, title: "Trust",        desc: "Verified carriers, insured cargo, transparent pricing. Always." },
  { icon: Users, title: "Partnership",  desc: "We win only when shippers and carriers both win." },
];

export default function About() {
  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 40px 100px", width: "100%" }}>
      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 80px" }}>
        <span className="chip" style={{ marginBottom: 18, display: "inline-flex" }}>OUR STORY</span>
        <h1 style={{ fontSize: "clamp(32px,4.5vw,62px)", fontWeight: 900, letterSpacing: "-2.5px", lineHeight: 1.08, color: C.text, marginTop: 14, marginBottom: 24 }}>
          We built FreightFlow because<br />
          <span className="text-gradient-blue">India's roads move the world's goods.</span>
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.75, color: C.mid }}>
          ...and the trucks that carry them deserved better than phone calls and paperwork. We are rebuilding intercity logistics from the ground up — replacing fragmentation with precision, and uncertainty with visibility.
        </p>
      </motion.div>

      {/* Founder quote + image */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", marginBottom: 100 }}>
        {/* Image placeholder */}
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <div style={{ borderRadius: 24, overflow: "hidden", height: 460, position: "relative", background: "linear-gradient(145deg, #E8EEFF, #D4DAFF)", borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.06)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,1), 0 20px 60px rgba(99,102,241,0.12)" }}>
            {/* decorative abstract */}
            <div style={{ position: "absolute", top: "20%", left: "20%", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)", filter: "blur(30px)" }} />
            <div style={{ position: "absolute", bottom: "20%", right: "15%", width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,0.2) 0%, transparent 70%)", filter: "blur(25px)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 64, marginBottom: 12 }}>🚛</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.mid }}>FreightFlow · Est. 2022</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quote card */}
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="liquid-strong" style={{ padding: "40px 36px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "rgba(99,102,241,0.1)", borderTop: "1px solid rgba(99,102,241,0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
              <Quote size={20} color="#6366F1" />
            </div>
            <p style={{ fontSize: 18, lineHeight: 1.8, fontStyle: "italic", color: C.mid, marginBottom: 28 }}>
              "When we looked at the logistics sector, we didn't see an industry that needed disruption. We saw an industry that needed better tools. The drivers, the fleet owners, the shippers — they are already working incredibly hard. We just built the software to make that hard work count for more."
            </p>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Sarah Chen</div>
              <div style={{ fontSize: 13, color: "#6366F1", fontWeight: 600 }}>CEO & Co-founder</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ marginBottom: 100 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {[
            { value: "800+",  label: "Cities Connected", desc: "Across the Indian subcontinent." },
            { value: "50k",   label: "Verified Trucks",  desc: "On-boarded and background checked." },
            { value: "4 hr",  label: "Avg Match Time",   desc: "Load to carrier, on average." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div className="liquid liquid-hover liquid-shimmer" style={{ padding: "36px 32px", textAlign: "center", height: "100%" }}>
                <div className="text-gradient-blue" style={{ fontSize: 48, fontWeight: 900, letterSpacing: "-2px", lineHeight: 1, marginBottom: 10 }}>{s.value}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 14, color: C.mid }}>{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Values */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="chip" style={{ display: "inline-flex", marginBottom: 14 }}>OUR VALUES</span>
        <h2 style={{ fontSize: "clamp(26px,3vw,42px)", fontWeight: 900, letterSpacing: "-1px", color: C.text, marginTop: 14 }}>What we stand for</h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 100 }}>
        {VALUES.map((v, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <div className="liquid liquid-shimmer liquid-hover" style={{ padding: "28px 24px", height: "100%" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(99,102,241,0.08)", borderTop: "1px solid rgba(99,102,241,0.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                <v.icon size={20} color="#6366F1" />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>{v.title}</h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: C.mid }}>{v.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Team */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="chip" style={{ display: "inline-flex", marginBottom: 14 }}>THE TEAM</span>
        <h2 style={{ fontSize: "clamp(26px,3vw,42px)", fontWeight: 900, letterSpacing: "-1px", color: C.text, marginTop: 14 }}>Built by builders</h2>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 80 }}>
        {TEAM.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <div className="liquid liquid-hover" style={{ padding: "28px 24px", textAlign: "center" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: m.bg, borderTop: `1px solid ${m.color}44`, borderLeft: `1px solid ${m.color}22`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 17, fontWeight: 800, color: m.color, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                {m.init}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 4 }}>{m.name}</div>
              <div style={{ fontSize: 12.5, color: m.color, fontWeight: 600 }}>{m.role}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="liquid-strong" style={{ padding: "64px 52px", textAlign: "center", position: "relative" }}>
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 500, height: 200, background: "radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)", filter: "blur(50px)", pointerEvents: "none" }} />
          <h2 style={{ fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, letterSpacing: "-1.5px", color: C.text, marginBottom: 14 }}>Join the movement</h2>
          <p style={{ fontSize: 17, color: C.mid, maxWidth: 440, margin: "0 auto 36px" }}>We are hiring across engineering, operations, and growth. Come help us move India.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <Link href="/contact" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ fontSize: 15, padding: "13px 28px" }}>Work with Us <ArrowRight size={15} /></button>
            </Link>
            <Link href="/quote" style={{ textDecoration: "none" }}>
              <button className="btn-glass" style={{ fontSize: 15, padding: "13px 24px" }}>Try the Platform</button>
            </Link>
          </div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 700px) {
          .values-grid { grid-template-columns: repeat(2,1fr) !important; }
          .team-grid { grid-template-columns: repeat(2,1fr) !important; }
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

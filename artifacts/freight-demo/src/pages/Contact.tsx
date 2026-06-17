import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const C = { text: "#0A0B14", mid: "rgba(10,11,20,0.55)", low: "rgba(10,11,20,0.38)", lowest: "rgba(10,11,20,0.28)" };

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.55)",
  borderTop: "1px solid rgba(255,255,255,0.9)",
  borderLeft: "1px solid rgba(255,255,255,0.7)",
  borderRight: "1px solid rgba(0,0,0,0.07)",
  borderBottom: "1px solid rgba(0,0,0,0.08)",
  borderRadius: 13,
  padding: "13px 16px",
  color: C.text,
  fontSize: 15,
  fontFamily: "inherit",
  outline: "none",
  boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 1px 3px rgba(0,0,0,0.04)",
  transition: "all 0.2s ease",
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.low, marginBottom: 8 }}>{children}</label>;
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 40px 100px", width: "100%" }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 64 }}>
        <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>CONTACT</span>
        <h1 style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 900, letterSpacing: "-2px", color: C.text, marginTop: 14, marginBottom: 14 }}>
          Get in Touch
        </h1>
        <p style={{ fontSize: 17, color: C.mid, maxWidth: 480, margin: "0 auto" }}>
          Questions about our platform, API integration, or enterprise pricing? We are ready to help.
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "start" }}>
        {/* Form */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <div className="liquid-strong" style={{ padding: "40px 36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(99,102,241,0.1)", borderTop: "1px solid rgba(99,102,241,0.3)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                <MessageCircle size={18} color="#6366F1" />
              </div>
              <h2 style={{ fontSize: 21, fontWeight: 700, color: C.text }}>Send a Message</h2>
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={e => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div>
                    <FieldLabel>Full Name</FieldLabel>
                    <input required type="text" placeholder="Your name" style={inputStyle} />
                  </div>
                  <div>
                    <FieldLabel>Email Address</FieldLabel>
                    <input required type="email" placeholder="you@company.com" style={inputStyle} />
                  </div>
                  <div>
                    <FieldLabel>Company</FieldLabel>
                    <input type="text" placeholder="Company name (optional)" style={inputStyle} />
                  </div>
                  <div>
                    <FieldLabel>Subject</FieldLabel>
                    <div style={{ position: "relative" }}>
                      <select required style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}>
                        <option value="">Select a topic...</option>
                        <option>Shipper Enquiry</option>
                        <option>Carrier Onboarding</option>
                        <option>Enterprise Pricing</option>
                        <option>API / Integration</option>
                        <option>Other</option>
                      </select>
                      <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", fontSize: 10, color: C.low, pointerEvents: "none" }}>▼</div>
                    </div>
                  </div>
                  <div>
                    <FieldLabel>Message</FieldLabel>
                    <textarea required rows={4} placeholder="Tell us how we can help..." style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 15, padding: "14px 24px", gap: 8 }}>
                    <Send size={15} /> Send Message
                  </button>
                </motion.form>
              ) : (
                <motion.div key="success" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "40px 0", textAlign: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(34,197,94,0.1)", borderTop: "1px solid rgba(34,197,94,0.4)", borderLeft: "1px solid rgba(34,197,94,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                    <CheckCircle2 size={28} color="#16A34A" />
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 8 }}>Message Sent!</h3>
                  <p style={{ fontSize: 15, color: C.mid }}>We'll get back to you within 24 hours.</p>
                  <button className="btn-glass" onClick={() => setSubmitted(false)} style={{ marginTop: 24, fontSize: 14 }}>Send Another</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Info column */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Offices */}
          <div className="liquid" style={{ padding: "32px 28px" }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 24 }}>Our Offices</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { icon: MapPin, color: "#6366F1", bg: "rgba(99,102,241,0.1)", border: "rgba(99,102,241,0.25)", city: "Mumbai HQ", addr: "Tower B, One BKC, Bandra Kurla Complex\nMumbai, Maharashtra 400051, India" },
                { icon: MapPin, color: "#D97706", bg: "rgba(217,119,6,0.1)", border: "rgba(217,119,6,0.25)", city: "Bangalore Engineering", addr: "3rd Floor, Prestige Tech Park, Koramangala\nBengaluru, Karnataka 560034, India" },
              ].map(o => (
                <div key={o.city} style={{ display: "flex", gap: 14 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: o.bg, borderTop: `1px solid ${o.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                    <o.icon size={16} color={o.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 4 }}>{o.city}</div>
                    <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.65, whiteSpace: "pre-line" }}>{o.addr}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(0,0,0,0.06)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.lowest, marginBottom: 7, display: "flex", alignItems: "center", gap: 5 }}>
                  <Phone size={11} /> Sales
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>+91 1800-FREIGHT</div>
              </div>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.lowest, marginBottom: 7, display: "flex", alignItems: "center", gap: 5 }}>
                  <Mail size={11} /> Support
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>help@freightflow.in</div>
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div style={{ borderRadius: 20, overflow: "hidden", position: "relative", background: "linear-gradient(145deg, #E8EEFF, #EEF2FF)", height: 200, borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.06)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,1), 0 8px 24px rgba(99,102,241,0.08)" }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.4 }}>
              <defs><pattern id="g2" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(99,102,241,0.2)" strokeWidth="1"/></pattern></defs>
              <rect width="100%" height="100%" fill="url(#g2)" />
            </svg>
            <div style={{ position: "absolute", left: "30%", top: "40%", width: 12, height: 12, borderRadius: "50%", background: "#6366F1", border: "2.5px solid white", boxShadow: "0 0 12px rgba(99,102,241,0.8)", transform: "translate(-50%,-50%)" }} />
            <div style={{ position: "absolute", left: "70%", top: "60%", width: 12, height: 12, borderRadius: "50%", background: "#D97706", border: "2.5px solid white", boxShadow: "0 0 12px rgba(217,119,6,0.8)", transform: "translate(-50%,-50%)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ padding: "8px 16px", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", borderRadius: 100, fontSize: 12.5, fontWeight: 600, color: C.mid, boxShadow: "0 4px 16px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,1)", border: "1px solid rgba(0,0,0,0.06)" }}>
                Coverage across 800+ cities
              </div>
            </div>
          </div>

          {/* Response time */}
          <div className="liquid" style={{ padding: "22px 24px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(34,197,94,0.1)", borderTop: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
              <Clock size={18} color="#16A34A" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>Fast Response Times</div>
              <div style={{ fontSize: 13, color: C.mid }}>Sales: &lt;2 hours · Support: &lt;24 hours</div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, MessageCircle } from "lucide-react";
// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { usePageMeta } from "@/lib/usePageMeta";

// const C = { text: "#0A0B14", mid: "rgba(10,11,20,0.55)", low: "rgba(10,11,20,0.38)", lowest: "rgba(10,11,20,0.28)" };

// const inputStyle: React.CSSProperties = {
//   width: "100%",
//   background: "rgba(255,255,255,0.55)",
//   borderTop: "1px solid rgba(255,255,255,0.9)",
//   borderLeft: "1px solid rgba(255,255,255,0.7)",
//   borderRight: "1px solid rgba(0,0,0,0.07)",
//   borderBottom: "1px solid rgba(0,0,0,0.08)",
//   borderRadius: 13,
//   padding: "13px 16px",
//   color: C.text,
//   fontSize: 15,
//   fontFamily: "inherit",
//   outline: "none",
//   boxShadow: "inset 0 1px 0 rgba(255,255,255,1), 0 1px 3px rgba(0,0,0,0.04)",
//   transition: "all 0.2s ease",
// };

// function FieldLabel({ children }: { children: React.ReactNode }) {
//   return <label style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: C.low, marginBottom: 8 }}>{children}</label>;
// }

// const WA_PHONE = "919819121717";

// export default function Contact() {
//   usePageMeta(
//     "Contact",
//     "Get in touch with Shree Krishna Logistics — Navi Mumbai. Call +91 98191 21717 or email logistikssk@gmail.com to enquire about a load or work with us as a carrier.",
//   );
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const fd = new FormData(e.currentTarget);
//     const msg = [
//       `Contact enquiry from the website`,
//       ``,
//       `Name: ${fd.get("name") || "-"}`,
//       `Email: ${fd.get("email") || "-"}`,
//       `Company: ${fd.get("company") || "-"}`,
//       `Topic: ${fd.get("subject") || "-"}`,
//       ``,
//       `${fd.get("message") || ""}`,
//     ].join("%0A");
//     window.open(`https://wa.me/${WA_PHONE}?text=${msg}`, "_blank", "noopener,noreferrer");
//     setSubmitted(true);
//   };

//   return (
//     <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 40px 100px", width: "100%" }}>
//       {/* Header */}
//       <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 64 }}>
//         <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>CONTACT</span>
//         <h1 style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 900, letterSpacing: "-2px", color: C.text, marginTop: 14, marginBottom: 14 }}>
//           Get in Touch
//         </h1>
//         <p style={{ fontSize: 17, color: C.mid, maxWidth: 480, margin: "0 auto" }}>
//           Have a load to move, a question about a shipment, or want to work with us as a truck operator? Send us a message.
//         </p>
//       </motion.div>

//       <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, alignItems: "start" }}>
//         {/* Form */}
//         <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
//           <div className="liquid-strong" style={{ padding: "40px 36px" }}>
//             <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
//               <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(99,102,241,0.1)", borderTop: "1px solid rgba(99,102,241,0.3)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
//                 <MessageCircle size={18} color="#6366F1" />
//               </div>
//               <h2 style={{ fontSize: 21, fontWeight: 700, color: C.text }}>Send a Message</h2>
//             </div>

//             <AnimatePresence mode="wait">
//               {!submitted ? (
//                 <motion.form key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
//                   <div>
//                     <FieldLabel>Full Name</FieldLabel>
//                     <input required name="name" type="text" placeholder="Your name" style={inputStyle} />
//                   </div>
//                   <div>
//                     <FieldLabel>Email Address</FieldLabel>
//                     <input required name="email" type="email" placeholder="you@company.com" style={inputStyle} />
//                   </div>
//                   <div>
//                     <FieldLabel>Company</FieldLabel>
//                     <input name="company" type="text" placeholder="Company name (optional)" style={inputStyle} />
//                   </div>
//                   <div>
//                     <FieldLabel>Subject</FieldLabel>
//                     <div style={{ position: "relative" }}>
//                       <select required name="subject" style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}>
//                         <option value="">Select a topic...</option>
//                         <option>Load enquiry (I have cargo to move)</option>
//                         <option>Truck operator (I have vehicles to run)</option>
//                         <option>Question about a shipment</option>
//                         <option>Something else</option>
//                       </select>
//                       <div style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", fontSize: 10, color: C.low, pointerEvents: "none" }}>▼</div>
//                     </div>
//                   </div>
//                   <div>
//                     <FieldLabel>Message</FieldLabel>
//                     <textarea required name="message" rows={4} placeholder="Tell us how we can help..." style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }} />
//                   </div>
//                   <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", fontSize: 15, padding: "14px 24px", gap: 8 }}>
//                     <Send size={15} /> Send on WhatsApp
//                   </button>
//                 </motion.form>
//               ) : (
//                 <motion.div key="success" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ padding: "40px 0", textAlign: "center" }}>
//                   <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(34,197,94,0.1)", borderTop: "1px solid rgba(34,197,94,0.4)", borderLeft: "1px solid rgba(34,197,94,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
//                     <CheckCircle2 size={28} color="#16A34A" />
//                   </div>
//                   <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 8 }}>Message Sent!</h3>
//                   <p style={{ fontSize: 15, color: C.mid }}>We'll get back to you within 24 hours.</p>
//                   <button className="btn-glass" onClick={() => setSubmitted(false)} style={{ marginTop: 24, fontSize: 14 }}>Send Another</button>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </motion.div>

//         {/* Info column */}
//         <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
//           {/* Offices */}
//           <div className="liquid" style={{ padding: "32px 28px" }}>
//             <h2 style={{ fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 24 }}>Our Office</h2>
//             <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
//               {[
//                 { icon: MapPin, color: "#6366F1", bg: "rgba(99,102,241,0.1)", border: "rgba(99,102,241,0.25)", city: "Head Office", addr: "CBD Belapur\nNavi Mumbai, Maharashtra, India" },
//               ].map(o => (
//                 <div key={o.city} style={{ display: "flex", gap: 14 }}>
//                   <div style={{ width: 38, height: 38, borderRadius: 11, background: o.bg, borderTop: `1px solid ${o.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
//                     <o.icon size={16} color={o.color} />
//                   </div>
//                   <div>
//                     <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 4 }}>{o.city}</div>
//                     <div style={{ fontSize: 13, color: C.mid, lineHeight: 1.65, whiteSpace: "pre-line" }}>{o.addr}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(0,0,0,0.06)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
//               <div>
//                 <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.lowest, marginBottom: 7, display: "flex", alignItems: "center", gap: 5 }}>
//                   <Phone size={11} /> Call us
//                 </div>
//                 <div style={{ fontSize: 14, fontWeight: 600, color: C.text, lineHeight: 1.5 }}>
//                   <a href="tel:+919819121717" style={{ color: "inherit", textDecoration: "none" }}>+91 98191 21717</a><br />
//                   <a href="tel:+919320121717" style={{ color: "inherit", textDecoration: "none" }}>+91 93201 21717</a>
//                 </div>
//               </div>
//               <div>
//                 <div style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: C.lowest, marginBottom: 7, display: "flex", alignItems: "center", gap: 5 }}>
//                   <Mail size={11} /> Email us
//                 </div>
//                 <div style={{ fontSize: 14, fontWeight: 600, color: C.text, wordBreak: "break-all" }}>
//                   <a href="mailto:logistikssk@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>logistikssk@gmail.com</a>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Map placeholder */}
//           <div style={{ borderRadius: 20, overflow: "hidden", position: "relative", background: "linear-gradient(145deg, #E8EEFF, #EEF2FF)", height: 200, borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.06)", boxShadow: "inset 0 1.5px 0 rgba(255,255,255,1), 0 8px 24px rgba(99,102,241,0.08)" }}>
//             <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.4 }}>
//               <defs><pattern id="g2" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(99,102,241,0.2)" strokeWidth="1"/></pattern></defs>
//               <rect width="100%" height="100%" fill="url(#g2)" />
//             </svg>
//             <div style={{ position: "absolute", left: "30%", top: "40%", width: 12, height: 12, borderRadius: "50%", background: "#6366F1", border: "2.5px solid white", boxShadow: "0 0 12px rgba(99,102,241,0.8)", transform: "translate(-50%,-50%)" }} />
//             <div style={{ position: "absolute", left: "70%", top: "60%", width: 12, height: 12, borderRadius: "50%", background: "#D97706", border: "2.5px solid white", boxShadow: "0 0 12px rgba(217,119,6,0.8)", transform: "translate(-50%,-50%)" }} />
//             <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
//               <div style={{ padding: "8px 16px", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", borderRadius: 100, fontSize: 12.5, fontWeight: 600, color: C.mid, boxShadow: "0 4px 16px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,1)", border: "1px solid rgba(0,0,0,0.06)" }}>
//                 Deliveries across 40+ cities
//               </div>
//             </div>
//           </div>

//           {/* Response time */}
//           <div className="liquid" style={{ padding: "22px 24px", display: "flex", alignItems: "center", gap: 14 }}>
//             <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(34,197,94,0.1)", borderTop: "1px solid rgba(34,197,94,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
//               <Clock size={18} color="#16A34A" />
//             </div>
//             <div>
//               <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>We usually reply the same day</div>
//               <div style={{ fontSize: 13, color: C.mid }}>Mon &ndash; Sat &middot; 9 AM &ndash; 8 PM IST</div>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       <style>{`
//         @media (max-width: 768px) {
//           .contact-grid { grid-template-columns: 1fr !important; }
//         }
//       `}</style>
//     </div>
//   );
// }

import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePageMeta } from '@/lib/usePageMeta';

const C = {
  text: '#0A0B14',
  mid: 'rgba(10,11,20,0.55)',
  low: 'rgba(10,11,20,0.38)',
  lowest: 'rgba(10,11,20,0.28)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.55)',
  borderTop: '1px solid rgba(255,255,255,0.9)',
  borderLeft: '1px solid rgba(255,255,255,0.7)',
  borderRight: '1px solid rgba(0,0,0,0.07)',
  borderBottom: '1px solid rgba(0,0,0,0.08)',
  borderRadius: 13,
  padding: '13px 16px',
  color: C.text,
  fontSize: 15,
  fontFamily: 'inherit',
  outline: 'none',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,1), 0 1px 3px rgba(0,0,0,0.04)',
  transition: 'all 0.2s ease',
};

function focusRing(e: React.FocusEvent<HTMLElement>) {
  e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)';
  e.currentTarget.style.boxShadow =
    'inset 0 1px 0 rgba(255,255,255,1), 0 0 0 4px rgba(99,102,241,0.12)';
}
function blurRing(e: React.FocusEvent<HTMLElement>) {
  e.currentTarget.style.borderColor = '';
  e.currentTarget.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,1), 0 1px 3px rgba(0,0,0,0.04)';
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label
      style={{
        display: 'block',
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: C.low,
        marginBottom: 8,
      }}
    >
      {children}
    </label>
  );
}

const WA_PHONE = '919819121717';
const MAP_QUERY = 'CBD Belapur, Navi Mumbai, Maharashtra';
const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

export default function Contact() {
  usePageMeta(
    'Contact',
    'Get in touch with Shree Krishna Logistics — Navi Mumbai. Call +91 98191 21717 or email logistikssk@gmail.com to enquire about a load or work with us as a carrier.',
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const msg = [
      `Contact enquiry from the website`,
      ``,
      `Name: ${fd.get('name') || '-'}`,
      `Email: ${fd.get('email') || '-'}`,
      `Company: ${fd.get('company') || '-'}`,
      `Topic: ${fd.get('subject') || '-'}`,
      ``,
      `${fd.get('message') || ''}`,
    ].join('%0A');
    window.open(`https://wa.me/${WA_PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 40px 100px', width: '100%' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: 64 }}
      >
        <span className="chip" style={{ marginBottom: 16, display: 'inline-flex' }}>
          CONTACT
        </span>
        <h1
          style={{
            fontSize: 'clamp(32px,4vw,56px)',
            fontWeight: 900,
            letterSpacing: '-2px',
            color: C.text,
            marginTop: 14,
            marginBottom: 14,
          }}
        >
          Get in Touch
        </h1>
        <p style={{ fontSize: 17, color: C.mid, maxWidth: 480, margin: '0 auto' }}>
          Have a load to move, a question about a shipment, or want to work with us as a truck
          operator? Send us a message.
        </p>
      </motion.div>

      <div
        className="contact-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'start' }}
      >
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="liquid-strong" style={{ padding: '40px 36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: 'rgba(99,102,241,0.1)',
                  borderTop: '1px solid rgba(99,102,241,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
                }}
              >
                <MessageCircle size={18} color="#6366F1" />
              </div>
              <h2 style={{ fontSize: 21, fontWeight: 700, color: C.text }}>Send a Message</h2>
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                >
                  <div>
                    <FieldLabel>Full Name</FieldLabel>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="Your name"
                      style={inputStyle}
                      onFocus={focusRing}
                      onBlur={blurRing}
                    />
                  </div>
                  <div>
                    <FieldLabel>Email Address</FieldLabel>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="you@company.com"
                      style={inputStyle}
                      onFocus={focusRing}
                      onBlur={blurRing}
                    />
                  </div>
                  <div>
                    <FieldLabel>Company</FieldLabel>
                    <input
                      name="company"
                      type="text"
                      placeholder="Company name (optional)"
                      style={inputStyle}
                      onFocus={focusRing}
                      onBlur={blurRing}
                    />
                  </div>
                  <div>
                    <FieldLabel>Subject</FieldLabel>
                    <div style={{ position: 'relative' }}>
                      <select
                        required
                        name="subject"
                        defaultValue=""
                        style={{
                          ...inputStyle,
                          appearance: 'none',
                          cursor: 'pointer',
                          paddingRight: 40,
                        }}
                        onFocus={focusRing}
                        onBlur={blurRing}
                      >
                        <option value="" disabled>
                          Select a topic...
                        </option>
                        <option>Load enquiry (I have cargo to move)</option>
                        <option>Truck operator (I have vehicles to run)</option>
                        <option>Question about a shipment</option>
                        <option>Something else</option>
                      </select>
                      <ChevronDown
                        size={16}
                        color={C.low}
                        style={{
                          position: 'absolute',
                          right: 14,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          pointerEvents: 'none',
                        }}
                      />
                    </div>
                  </div>
                  <div>
                    <FieldLabel>Message</FieldLabel>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="Tell us how we can help..."
                      style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                      onFocus={focusRing}
                      onBlur={blurRing}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      fontSize: 15,
                      padding: '14px 24px',
                      gap: 8,
                    }}
                  >
                    <Send size={15} /> Send on WhatsApp
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ padding: '40px 0', textAlign: 'center' }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: 'rgba(34,197,94,0.1)',
                      borderTop: '1px solid rgba(34,197,94,0.4)',
                      borderLeft: '1px solid rgba(34,197,94,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
                    }}
                  >
                    <CheckCircle2 size={28} color="#16A34A" />
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, marginBottom: 8 }}>
                    Message Sent!
                  </h3>
                  <p style={{ fontSize: 15, color: C.mid }}>
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    className="btn-glass"
                    onClick={() => setSubmitted(false)}
                    style={{ marginTop: 24, fontSize: 14 }}
                  >
                    Send Another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Info column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
        >
          {/* Offices */}
          <div className="liquid" style={{ padding: '32px 28px' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: C.text, marginBottom: 24 }}>
              Our Office
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {[
                {
                  icon: MapPin,
                  color: '#6366F1',
                  bg: 'rgba(99,102,241,0.1)',
                  border: 'rgba(99,102,241,0.25)',
                  city: 'Head Office',
                  addr: 'CBD Belapur\nNavi Mumbai, Maharashtra, India',
                },
              ].map((o) => (
                <div key={o.city} style={{ display: 'flex', gap: 14 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 11,
                      background: o.bg,
                      borderTop: `1px solid ${o.border}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
                    }}
                  >
                    <o.icon size={16} color={o.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 4 }}>
                      {o.city}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: C.mid,
                        lineHeight: 1.65,
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {o.addr}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 24,
                paddingTop: 20,
                borderTop: '1px solid rgba(0,0,0,0.06)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: C.lowest,
                    marginBottom: 7,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Phone size={11} /> Call us
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text, lineHeight: 1.5 }}>
                  <a href="tel:+919819121717" style={{ color: 'inherit', textDecoration: 'none' }}>
                    +91 98191 21717
                  </a>
                  <br />
                  <a href="tel:+919320121717" style={{ color: 'inherit', textDecoration: 'none' }}>
                    +91 93201 21717
                  </a>
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: C.lowest,
                    marginBottom: 7,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  <Mail size={11} /> Email us
                </div>
                <div
                  style={{ fontSize: 14, fontWeight: 600, color: C.text, wordBreak: 'break-all' }}
                >
                  <a
                    href="mailto:logistikssk@gmail.com"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    logistikssk@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Real embedded map */}
          <div
            style={{
              borderRadius: 20,
              overflow: 'hidden',
              position: 'relative',
              height: 220,
              borderTop: '1px solid rgba(255,255,255,0.95)',
              borderLeft: '1px solid rgba(255,255,255,0.7)',
              borderRight: '1px solid rgba(0,0,0,0.05)',
              borderBottom: '1px solid rgba(0,0,0,0.06)',
              boxShadow: '0 8px 24px rgba(99,102,241,0.1)',
            }}
          >
            <iframe
              title="Shree Krishna Logistics — CBD Belapur, Navi Mumbai"
              src={MAP_EMBED_SRC}
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block', filter: 'grayscale(8%) contrast(0.97)' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'absolute',
                bottom: 12,
                left: 12,
                padding: '7px 14px',
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(10px)',
                borderRadius: 100,
                fontSize: 12,
                fontWeight: 700,
                color: C.text,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <MapPin size={12} color="#6366F1" /> Open in Google Maps
            </a>
          </div>

          {/* Response time */}
          <div
            className="liquid"
            style={{ padding: '22px 24px', display: 'flex', alignItems: 'center', gap: 14 }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(34,197,94,0.1)',
                borderTop: '1px solid rgba(34,197,94,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              <Clock size={18} color="#16A34A" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>
                We usually reply the same day
              </div>
              <div style={{ fontSize: 13, color: C.mid }}>
                Mon &ndash; Sat &middot; 9 AM &ndash; 8 PM IST
              </div>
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

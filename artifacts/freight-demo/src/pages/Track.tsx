import { useState } from "react";
import { Search, MapPin, Truck, CheckCircle2, Clock, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const C = { text: "#0A0B14", mid: "rgba(10,11,20,0.55)", low: "rgba(10,11,20,0.38)", lowest: "rgba(10,11,20,0.28)" };

const STEPS = [
  { label: "Booked",       time: "10:30 AM, Oct 24", completed: true  },
  { label: "Truck Assigned",time: "11:45 AM, Oct 24", completed: true  },
  { label: "Picked Up",    time: "02:15 PM, Oct 24", completed: true  },
  { label: "In Transit",   time: "Current Status",    active: true     },
  { label: "Delivered",    time: "Est. Oct 26",       completed: false },
];

export default function Track() {
  const [trackingId, setTrackingId] = useState("");
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) setIsTracking(true);
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 40px 100px", width: "100%" }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>LIVE TRACKING</span>
        <h1 style={{ fontSize: "clamp(32px,4vw,56px)", fontWeight: 900, letterSpacing: "-2px", color: C.text, marginTop: 14, marginBottom: 14 }}>
          Track Your Shipment
        </h1>
        <p style={{ fontSize: 17, color: C.mid }}>Enter your tracking ID to see real-time status and live location.</p>
      </motion.div>

      {/* Search box */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ maxWidth: 600, margin: "0 auto 40px" }}>
        <div className="liquid-strong" style={{ padding: "28px 28px" }}>
          <form onSubmit={handleTrack} style={{ display: "flex", gap: 12 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <Search size={17} style={{ position: "absolute", left: 15, top: "50%", transform: "translateY(-50%)", color: C.low, pointerEvents: "none" }} />
              <input
                type="text"
                value={trackingId}
                onChange={e => setTrackingId(e.target.value)}
                placeholder="e.g. FLW-2024-001"
                className="glass-input"
                style={{ paddingLeft: 44, textTransform: "uppercase", fontSize: 16 }}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ padding: "12px 24px", fontSize: 15, whiteSpace: "nowrap" }}>
              Track
            </button>
          </form>
          <div style={{ marginTop: 14, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["FLW-2024-001", "FLW-2024-002"].map(id => (
              <button key={id} onClick={() => { setTrackingId(id); setIsTracking(true); }} style={{ padding: "4px 12px", borderRadius: 100, fontSize: 11.5, fontWeight: 600, background: "rgba(99,102,241,0.07)", color: "#6366F1", borderTop: "1px solid rgba(99,102,241,0.3)", borderLeft: "1px solid rgba(99,102,241,0.15)", borderRight: "1px solid rgba(99,102,241,0.06)", borderBottom: "1px solid rgba(99,102,241,0.06)", cursor: "pointer", fontFamily: "inherit", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7)" }}>
                Try {id}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Results */}
      <AnimatePresence>
        {isTracking && (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
            <div className="liquid-strong" style={{ padding: "40px 44px", marginBottom: 24 }}>
              {/* Top row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 44 }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: C.lowest, marginBottom: 6 }}>Tracking ID</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: C.text, letterSpacing: "-0.5px" }}>{(trackingId || "FLW-2024-001").toUpperCase()}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: C.lowest, marginBottom: 6 }}>Est. Delivery</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "#6366F1" }}>Oct 26, 2024</div>
                </div>
              </div>

              {/* Progress stepper */}
              <div style={{ position: "relative", marginBottom: 52 }}>
                {/* Track lines */}
                <div style={{ position: "absolute", top: 20, left: 0, right: 0, height: 3, background: "rgba(0,0,0,0.07)", borderRadius: 2 }} />
                <div style={{ position: "absolute", top: 20, left: 0, width: "70%", height: 3, background: "linear-gradient(90deg, #6366F1, #818CF8)", borderRadius: 2, boxShadow: "0 0 12px rgba(99,102,241,0.4)" }} />
                <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
                  {STEPS.map((step, i) => (
                    <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 100 }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12, zIndex: 1, transition: "all 0.4s ease",
                        ...(step.active ? {
                          background: "linear-gradient(145deg,#6366F1,#818CF8)",
                          boxShadow: "0 0 20px rgba(99,102,241,0.5), inset 0 1px 0 rgba(255,255,255,0.3)",
                          transform: "scale(1.15)",
                        } : step.completed ? {
                          background: "rgba(99,102,241,0.12)",
                          borderTop: "1px solid rgba(99,102,241,0.4)",
                          borderLeft: "1px solid rgba(99,102,241,0.2)",
                          borderRight: "1px solid rgba(99,102,241,0.08)",
                          borderBottom: "1px solid rgba(99,102,241,0.06)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)",
                        } : {
                          background: "rgba(255,255,255,0.5)",
                          borderTop: "1px solid rgba(255,255,255,0.95)",
                          borderLeft: "1px solid rgba(255,255,255,0.7)",
                          borderRight: "1px solid rgba(0,0,0,0.05)",
                          borderBottom: "1px solid rgba(0,0,0,0.06)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,1)",
                        }),
                      }}>
                        {step.active ? <Truck size={18} color="white" /> :
                         step.completed ? <CheckCircle2 size={18} color="#6366F1" /> :
                         <Clock size={18} color={C.lowest} />}
                      </div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, textAlign: "center", marginBottom: 4, color: step.active ? C.text : step.completed ? C.mid : C.lowest }}>{step.label}</div>
                      <div style={{ fontSize: 10.5, color: C.lowest, textAlign: "center" }}>{step.time}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Details grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {/* Route */}
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {/* Origin */}
                  <div style={{ padding: "18px 20px", background: "rgba(255,255,255,0.55)", borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.04)", borderBottom: "1px solid rgba(0,0,0,0.05)", borderRadius: 16, boxShadow: "inset 0 1px 0 rgba(255,255,255,1)" }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(99,102,241,0.08)", borderTop: "1px solid rgba(99,102,241,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <MapPin size={16} color="#6366F1" />
                      </div>
                      <div>
                        <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.lowest, marginBottom: 4 }}>Origin</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: C.text }}>Mumbai, Maharashtra</div>
                        <div style={{ fontSize: 13, color: C.mid }}>Bhiwandi Warehouse</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(217,119,6,0.08)", borderTop: "1px solid rgba(217,119,6,0.25)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <Navigation size={16} color="#D97706" />
                      </div>
                      <div>
                        <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.lowest, marginBottom: 4 }}>Destination</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: C.text }}>Delhi, NCR</div>
                        <div style={{ fontSize: 13, color: C.mid }}>Okhla Industrial Area</div>
                      </div>
                    </div>
                  </div>

                  {/* Driver */}
                  <div style={{ padding: "18px 20px", background: "rgba(255,255,255,0.55)", borderTop: "1px solid rgba(255,255,255,0.95)", borderLeft: "1px solid rgba(255,255,255,0.7)", borderRight: "1px solid rgba(0,0,0,0.04)", borderBottom: "1px solid rgba(0,0,0,0.05)", borderRadius: 16, boxShadow: "inset 0 1px 0 rgba(255,255,255,1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: C.lowest, marginBottom: 5 }}>Driver & Vehicle</div>
                      <div style={{ fontSize: 15, fontWeight: 600, color: C.text }}>Rajesh Kumar</div>
                      <div style={{ fontSize: 13, color: C.mid }}>MH 04 AB 1234 · 32ft Container</div>
                    </div>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(99,102,241,0.1)", borderTop: "1px solid rgba(99,102,241,0.3)", borderLeft: "1px solid rgba(99,102,241,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: "#6366F1", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)" }}>
                      RK
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div style={{ borderRadius: 16, overflow: "hidden", position: "relative", background: "linear-gradient(145deg, #E8EEFF, #EEF2FF)", border: "1px solid rgba(99,102,241,0.15)", minHeight: 240 }}>
                  {/* grid overlay */}
                  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.4 }}>
                    <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(99,102,241,0.18)" strokeWidth="1"/></pattern></defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                  {/* route path */}
                  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                    <path d="M 80 220 Q 180 140 260 100 T 420 50" fill="none" stroke="rgba(99,102,241,0.45)" strokeWidth="3" strokeDasharray="8 6" />
                  </svg>
                  {/* markers */}
                  <div style={{ position: "absolute", left: 80, top: 220, width: 14, height: 14, borderRadius: "50%", background: "#6366F1", border: "2.5px solid white", boxShadow: "0 0 12px rgba(99,102,241,0.7)", transform: "translate(-50%,-50%)" }} />
                  <div style={{ position: "absolute", left: 420, top: 50, width: 14, height: 14, borderRadius: "50%", background: "#D97706", border: "2.5px solid white", boxShadow: "0 0 12px rgba(217,119,6,0.7)", transform: "translate(-50%,-50%)" }} />
                  {/* truck badge */}
                  <div style={{ position: "absolute", left: 240, top: 110, transform: "translate(-50%,-50%)", background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)", borderRadius: 100, padding: "6px 12px", fontSize: 11.5, fontWeight: 700, color: "#6366F1", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 4px 16px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,1)", border: "1px solid rgba(99,102,241,0.2)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22C55E", boxShadow: "0 0 6px rgba(34,197,94,0.7)", display: "inline-block" }} />
                    In Transit
                  </div>
                  {/* city labels */}
                  <div style={{ position: "absolute", bottom: 16, left: 16, fontSize: 11, fontWeight: 600, color: C.mid }}>Mumbai</div>
                  <div style={{ position: "absolute", top: 16, right: 16, fontSize: 11, fontWeight: 600, color: C.mid }}>Delhi</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

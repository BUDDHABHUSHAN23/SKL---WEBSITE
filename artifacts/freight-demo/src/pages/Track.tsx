import { useState, useCallback, useRef } from "react";
import Papa from "papaparse";
import {
  Search, MapPin, Truck, CheckCircle2, Clock, Navigation,
  FileSpreadsheet, Link2, RefreshCw, AlertCircle, Package,
  Phone, ArrowRight, RotateCcw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAVY  = "#1A1A2E";
const NAVY2 = "#29488C";
const TEAL  = "#32B392";
const BODY  = "#4A5568";
const MUTED = "rgba(26,26,46,0.38)";
const LOW   = "rgba(26,26,46,0.26)";

// ── Demo shipment records (mirrors your Excel sheet columns) ─────
interface ShipmentRow {
  id: string; origin: string; destination: string; status: string;
  location: string; driver: string; vehicle: string; vehicleType: string;
  eta: string; progress: number; type: string; goods: string; weight: string;
}

const DEMO_DATA: ShipmentRow[] = [
  { id: "SKL-2024-001", origin: "Mumbai, MH",    destination: "Delhi, NCR",    status: "In Transit", location: "Jaipur, Rajasthan",   driver: "Rajesh Kumar",  vehicle: "MH 04 AB 1234", vehicleType: "32ft Container", eta: "Oct 26, 2024", progress: 68, type: "FTL",        goods: "Electronics",     weight: "12 MT" },
  { id: "SKL-2024-002", origin: "Delhi, NCR",    destination: "Pune, MH",      status: "Delivered",  location: "Pune, MH",             driver: "Suresh Patel",  vehicle: "DL 01 CD 5678", vehicleType: "24ft Trailer",   eta: "Oct 24, 2024", progress: 100, type: "PTL",       goods: "FMCG",            weight: "6 MT" },
  { id: "SKL-2024-003", origin: "Chennai, TN",   destination: "Hyderabad, TS", status: "Picked Up",  location: "Chennai, TN",          driver: "Ramesh Nair",   vehicle: "TN 22 XY 9999", vehicleType: "14ft Reefer",    eta: "Oct 27, 2024", progress: 20, type: "Cold Chain", goods: "Dairy / Pharma",  weight: "4 MT" },
  { id: "SKL-2024-004", origin: "Kolkata, WB",   destination: "Bengaluru, KA", status: "In Transit", location: "Vijayawada, AP",       driver: "Arjun Das",     vehicle: "WB 08 GH 3344", vehicleType: "32ft Container", eta: "Oct 28, 2024", progress: 55, type: "FTL",        goods: "Auto Parts",      weight: "15 MT" },
  { id: "SKL-2024-005", origin: "Ahmedabad, GJ", destination: "Mumbai, MH",   status: "Booked",     location: "Ahmedabad, GJ",        driver: "Pending",       vehicle: "TBD",           vehicleType: "20ft Open",      eta: "Oct 26, 2024", progress: 5,  type: "Express",    goods: "Textiles",        weight: "3 MT" },
  { id: "SKL-2024-006", origin: "Jaipur, RJ",    destination: "Nagpur, MH",   status: "In Transit", location: "Kota, Rajasthan",      driver: "Mukesh Singh",  vehicle: "RJ 14 MN 7788", vehicleType: "24ft Trailer",   eta: "Oct 27, 2024", progress: 38, type: "PTL",        goods: "Cement Bags",     weight: "9 MT" },
];

const STATUS_CFG: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  "Booked":     { bg: "#EFF6FF", text: "#1D4ED8", dot: "#3B82F6", label: "Booked" },
  "Picked Up":  { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316", label: "Picked Up" },
  "In Transit": { bg: "#F0FBF7", text: "#065F46", dot: TEAL,      label: "In Transit" },
  "Delivered":  { bg: "#F0FFF4", text: "#166534", dot: "#16A34A", label: "Delivered" },
};

const JOURNEY_STEPS = ["Booked", "Truck Assigned", "Picked Up", "In Transit", "Delivered"];

function stepState(status: string, stepLabel: string) {
  const order = JOURNEY_STEPS.indexOf(stepLabel);
  const currentOrder = ["Booked", "Booked", "Picked Up", "In Transit", "Delivered"]
    .indexOf(status === "Truck Assigned" ? "Booked" : status);
  const cur = {
    "Booked": 0, "Truck Assigned": 1, "Picked Up": 2, "In Transit": 3, "Delivered": 4,
  }[status] ?? 0;
  if (order < cur) return "done";
  if (order === cur) return "active";
  return "pending";
}

function parseRow(row: Record<string, string>, i: number): ShipmentRow {
  return {
    id:          row["ID"] || row["Tracking ID"] || `ROW-${i + 1}`,
    origin:      row["Origin"] || "—",
    destination: row["Destination"] || "—",
    status:      row["Status"] || "Unknown",
    location:    row["Current Location"] || row["Location"] || "—",
    driver:      row["Driver"] || "—",
    vehicle:     row["Vehicle"] || "—",
    vehicleType: row["Vehicle Type"] || "—",
    eta:         row["ETA"] || "—",
    progress:    parseInt(row["Progress"] || "0", 10) || 0,
    type:        row["Load Type"] || row["Type"] || "—",
    goods:       row["Goods"] || row["Cargo"] || "—",
    weight:      row["Weight"] || "—",
  };
}

/* ─── RESULT CARD ────────────────────────────────────────────── */
function ResultCard({ s, onReset }: { s: ShipmentRow; onReset: () => void }) {
  const cfg = STATUS_CFG[s.status] ?? { bg: "#F4F6F8", text: BODY, dot: "#9CA3AF", label: s.status };

  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: MUTED, marginBottom: 5 }}>Tracking Result</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: NAVY, letterSpacing: "-0.5px" }}>{s.id}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 100, background: cfg.bg, fontSize: 13, fontWeight: 700, color: cfg.text }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
            {cfg.label}
          </span>
          <button onClick={onReset} style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", background: "transparent", border: "1px solid rgba(0,0,0,0.1)", borderRadius: 100, fontSize: 12.5, color: MUTED, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s ease" }}>
            <RotateCcw size={12} /> Track another
          </button>
        </div>
      </div>

      {/* Journey stepper */}
      <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 20, padding: "32px 36px", marginBottom: 20, boxShadow: "0 4px 24px rgba(0,0,0,0.05)" }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: MUTED, marginBottom: 28 }}>Journey Progress</div>

        {/* Steps */}
        <div style={{ position: "relative", marginBottom: 36 }}>
          {/* Track */}
          <div style={{ position: "absolute", top: 18, left: "calc(10% + 18px)", right: "calc(10% + 18px)", height: 3, background: "rgba(0,0,0,0.07)", borderRadius: 2 }} />
          <div style={{
            position: "absolute", top: 18,
            left: "calc(10% + 18px)",
            width: `calc(${s.progress}% * 0.8)`,
            height: 3, background: s.status === "Delivered" ? "#16A34A" : TEAL,
            borderRadius: 2, transition: "width 0.9s ease",
          }} />

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            {JOURNEY_STEPS.map((step, i) => {
              const state = stepState(s.status, step);
              return (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "20%", position: "relative", zIndex: 1 }}>
                  <motion.div
                    initial={{ scale: 0.8 }} animate={{ scale: state === "active" ? 1.12 : 1 }} transition={{ type: "spring", stiffness: 300 }}
                    style={{
                      width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10, flexShrink: 0,
                      background: state === "active" ? TEAL : state === "done" ? "#F0FBF7" : "#F4F6F8",
                      border: state === "active" ? `2px solid ${TEAL}` : state === "done" ? "1px solid rgba(50,179,146,0.4)" : "1px solid rgba(0,0,0,0.09)",
                      boxShadow: state === "active" ? `0 0 16px rgba(50,179,146,0.4)` : "none",
                    }}>
                    {state === "active" ? <Truck size={15} color="white" /> :
                     state === "done"   ? <CheckCircle2 size={15} color={TEAL} /> :
                                          <Clock size={15} color="rgba(26,26,46,0.2)" />}
                  </motion.div>
                  <div style={{ fontSize: 11, fontWeight: 600, textAlign: "center", color: state === "active" ? NAVY : state === "done" ? BODY : MUTED, lineHeight: 1.3 }}>{step}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current location banner */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.2)", borderRadius: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: TEAL, flexShrink: 0 }} />
          <span style={{ fontSize: 13.5, color: BODY }}>
            <strong style={{ color: NAVY, fontWeight: 700 }}>Current location:</strong> {s.location}
          </span>
          <span style={{ marginLeft: "auto", fontSize: 12, color: MUTED }}>ETA: <strong style={{ color: NAVY }}>{s.eta}</strong></span>
        </div>
      </div>

      {/* Details grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        {/* Route */}
        <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 20, padding: "28px 28px", boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: MUTED, marginBottom: 22 }}>Route Details</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", paddingBottom: 20 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <MapPin size={16} color={NAVY2} />
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: MUTED, marginBottom: 4 }}>Origin</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{s.origin}</div>
              </div>
            </div>

            {/* connector */}
            <div style={{ marginLeft: 19, width: 1, height: 24, background: "rgba(0,0,0,0.07)", marginBottom: 4 }} />

            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", paddingTop: 4 }}>
              <div style={{ width: 38, height: 38, borderRadius: 11, background: "#FFF7ED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Navigation size={16} color="#D97706" />
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: MUTED, marginBottom: 4 }}>Destination</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{s.destination}</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(0,0,0,0.06)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {[
                { label: "Load Type", val: s.type },
                { label: "Cargo",     val: s.goods },
                { label: "Weight",    val: s.weight },
                { label: "Vehicle",   val: s.vehicleType },
              ].map(({ label, val }) => (
                <div key={label}>
                  <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: LOW, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: NAVY }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map viz + Driver */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* SVG Route map */}
          <div style={{ flex: 1, background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 20, overflow: "hidden", position: "relative", minHeight: 200, boxShadow: "0 4px 24px rgba(0,0,0,0.04)" }}>
            <svg style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}>
              <defs>
                <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Route path */}
              <path d="M 60 200 Q 160 150 240 100 T 420 40" fill="none" stroke="rgba(50,179,146,0.35)" strokeWidth="3" strokeDasharray="10 7" />
              {/* Progress fill */}
              <path d="M 60 200 Q 160 150 240 100 T 420 40" fill="none" stroke={TEAL} strokeWidth="3"
                strokeDasharray="400" strokeDashoffset={400 - (s.progress / 100 * 400)} style={{ transition: "stroke-dashoffset 1s ease" }} />
            </svg>
            {/* Origin dot */}
            <div style={{ position: "absolute", left: 60, top: 200, width: 14, height: 14, borderRadius: "50%", background: NAVY2, border: "2.5px solid #fff", boxShadow: "0 0 10px rgba(41,72,140,0.4)", transform: "translate(-50%,-50%)" }} />
            {/* Destination dot */}
            <div style={{ position: "absolute", left: 420, top: 40, width: 14, height: 14, borderRadius: "50%", background: "#D97706", border: "2.5px solid #fff", boxShadow: "0 0 10px rgba(217,119,6,0.4)", transform: "translate(-50%,-50%)" }} />
            {/* Truck badge at progress position */}
            <div style={{ position: "absolute", left: `${20 + s.progress * 0.62}%`, top: `${72 - s.progress * 0.38}%`, transform: "translate(-50%,-50%)", background: "rgba(255,255,255,0.96)", borderRadius: 100, padding: "5px 11px", fontSize: 11, fontWeight: 700, color: TEAL, display: "flex", alignItems: "center", gap: 5, boxShadow: "0 4px 14px rgba(0,0,0,0.1)", border: "1px solid rgba(50,179,146,0.25)" }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: TEAL }} />
              {s.status}
            </div>
            {/* Labels */}
            <div style={{ position: "absolute", bottom: 14, left: 14, fontSize: 10.5, fontWeight: 600, color: MUTED }}>{s.origin.split(",")[0]}</div>
            <div style={{ position: "absolute", top: 14, right: 14, fontSize: 10.5, fontWeight: 600, color: MUTED }}>{s.destination.split(",")[0]}</div>
          </div>

          {/* Driver */}
          <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "#F0F4FA", border: "1px solid rgba(41,72,140,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: NAVY2 }}>
                {s.driver === "Pending" ? "?" : s.driver.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: MUTED, marginBottom: 3 }}>Driver & Vehicle</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: NAVY }}>{s.driver}</div>
                <div style={{ fontSize: 12, color: MUTED, marginTop: 1 }}>{s.vehicle} · {s.vehicleType}</div>
              </div>
            </div>
            {s.driver !== "Pending" && (
              <a href="tel:+911800000000" style={{ width: 38, height: 38, borderRadius: "50%", background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.3)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", flexShrink: 0 }}>
                <Phone size={15} color={TEAL} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Support footer */}
      <div style={{ padding: "16px 22px", background: "#fff", border: "1px solid rgba(0,0,0,0.06)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
        <div style={{ fontSize: 13, color: BODY }}>
          Need help? Contact your Shree Krishna Logistics coordinator or reach us at <strong style={{ color: NAVY }}>+91 1800-SKL-INDIA</strong>
        </div>
        <a href="/contact" style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 13, fontWeight: 600, color: TEAL, textDecoration: "none" }}>
          Contact Support <ArrowRight size={13} />
        </a>
      </div>
    </motion.div>
  );
}

/* ─── MAIN PAGE ──────────────────────────────────────────────── */
export default function Track() {
  const [input, setInput]       = useState("");
  const [result, setResult]     = useState<ShipmentRow | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [data, setData]         = useState<ShipmentRow[]>(DEMO_DATA);
  const [sheetUrl, setSheetUrl] = useState("");
  const [showAdmin, setShowAdmin] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim().toUpperCase();
    if (!q) return;
    const found = data.find(s => s.id.toUpperCase() === q);
    if (found) { setResult(found); setNotFound(false); }
    else        { setResult(null); setNotFound(true); }
  };

  const handleReset = () => {
    setResult(null); setNotFound(false); setInput("");
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  const fetchSheet = useCallback(async (url: string) => {
    setLoading(true); setError("");
    try {
      let csvUrl = url;
      const sheetMatch = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (sheetMatch) {
        const gidMatch = url.match(/[?&]gid=(\d+)/);
        csvUrl = `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv&gid=${gidMatch ? gidMatch[1] : "0"}`;
      }
      const res = await fetch(csvUrl);
      if (!res.ok) throw new Error("Could not fetch — make sure the sheet is published to the web.");
      const text = await res.text();
      const parsed = Papa.parse<Record<string, string>>(text, { header: true, skipEmptyLines: true });
      if (!parsed.data.length) throw new Error("Sheet appears empty or uses an unrecognised format.");
      setData(parsed.data.map(parseRow));
      setShowAdmin(false);
      setResult(null); setNotFound(false);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div style={{ maxWidth: 860, margin: "0 auto", padding: "64px 40px 100px", width: "100%" }}>

      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: "center", marginBottom: 48 }}>
        <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>
          <span className="pulse-dot" /> LIVE TRACKING
        </span>
        <h1 style={{ fontSize: "clamp(32px,5vw,60px)", fontWeight: 900, letterSpacing: "-2.5px", color: NAVY, marginTop: 14, marginBottom: 14, lineHeight: 1.05 }}>
          Track Your Shipment
        </h1>
        <p style={{ fontSize: 16, color: BODY, lineHeight: 1.65, maxWidth: 440, margin: "0 auto" }}>
          Enter the unique tracking ID shared by your Shree Krishna Logistics coordinator to see your shipment's live status.
        </p>
      </motion.div>

      {/* Search card */}
      <AnimatePresence mode="wait">
        {!result && (
          <motion.div key="search" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
            <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 20, padding: "36px 36px 32px", boxShadow: "0 8px 40px rgba(0,0,0,0.07)", marginBottom: 16 }}>
              <form onSubmit={handleTrack}>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: MUTED, marginBottom: 10 }}>
                  Your Tracking ID
                </label>
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ position: "relative", flex: 1 }}>
                    <Search size={16} style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: MUTED, pointerEvents: "none" }} />
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={e => { setInput(e.target.value); setNotFound(false); }}
                      placeholder="e.g. SKL-2024-001"
                      autoFocus
                      style={{
                        width: "100%", paddingLeft: 46, padding: "14px 18px 14px 46px",
                        background: "#F7F8FA", border: `1.5px solid ${notFound ? "rgba(220,38,38,0.4)" : "rgba(0,0,0,0.09)"}`,
                        borderRadius: 12, fontSize: 16, fontWeight: 600, color: NAVY,
                        fontFamily: "inherit", outline: "none", letterSpacing: "0.02em",
                        transition: "border 0.2s, box-shadow 0.2s",
                      }}
                      onFocus={e => { e.target.style.borderColor = TEAL; e.target.style.background = "#fff"; e.target.style.boxShadow = `0 0 0 3px rgba(50,179,146,0.1)`; }}
                      onBlur={e => { e.target.style.borderColor = notFound ? "rgba(220,38,38,0.4)" : "rgba(0,0,0,0.09)"; e.target.style.background = "#F7F8FA"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ padding: "14px 28px", fontSize: 15, whiteSpace: "nowrap", gap: 7 }}>
                    Track <ArrowRight size={15} />
                  </button>
                </div>

                {/* Not found error */}
                <AnimatePresence>
                  {notFound && (
                    <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 7, padding: "10px 14px", background: "#FFF2F2", border: "1px solid rgba(220,38,38,0.2)", borderRadius: 10 }}>
                      <AlertCircle size={14} color="#DC2626" />
                      <span style={{ fontSize: 13, color: "#DC2626" }}>
                        Tracking ID <strong>"{input}"</strong> not found. Please check the ID and try again.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              {/* Sample IDs — for demo only */}
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 11.5, color: MUTED }}>Demo IDs:</span>
                {DEMO_DATA.slice(0, 4).map(s => (
                  <button key={s.id} onClick={() => { setInput(s.id); setNotFound(false); }}
                    style={{ padding: "4px 12px", borderRadius: 100, fontSize: 11.5, fontWeight: 600, background: "#F0F4FA", color: NAVY2, border: "1px solid rgba(41,72,140,0.15)", cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s ease" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "#E3EBF8"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "#F0F4FA"; }}>
                    {s.id}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* RESULT */}
        {result && (
          <motion.div key="result">
            <ResultCard s={result} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin / sheet connect — discreet, at the bottom */}
      <div style={{ marginTop: 40, textAlign: "center" }}>
        <button
          onClick={() => setShowAdmin(!showAdmin)}
          style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 16px", background: "transparent", border: "1px solid rgba(0,0,0,0.09)", borderRadius: 100, fontSize: 12, color: LOW, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s ease" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.18)"; (e.currentTarget as HTMLElement).style.color = BODY; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,0,0,0.09)"; (e.currentTarget as HTMLElement).style.color = LOW; }}>
          <FileSpreadsheet size={12} />
          {data === DEMO_DATA ? "Connect live sheet (admin)" : "Sheet connected · reconfigure"}
        </button>
      </div>

      <AnimatePresence>
        {showAdmin && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} style={{ marginTop: 16 }}>
            <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 16, padding: "24px 24px 20px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
                <Link2 size={15} color={TEAL} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Connect Your Google Sheet</div>
                  <p style={{ fontSize: 12.5, color: BODY, lineHeight: 1.6 }}>
                    Publish your sheet as CSV (<strong>File → Share → Publish to web → CSV</strong>) and paste the URL below.<br />
                    Required columns: <code style={{ background: "#F0F4F8", padding: "1px 5px", borderRadius: 3, fontSize: 11 }}>ID, Origin, Destination, Status, Current Location, Driver, Vehicle, ETA, Progress, Load Type</code>
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ position: "relative", flex: 1 }}>
                  <Link2 size={12} style={{ position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)", color: MUTED, pointerEvents: "none" }} />
                  <input type="url" value={sheetUrl} onChange={e => setSheetUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/..."
                    style={{ width: "100%", paddingLeft: 34, padding: "10px 14px 10px 34px", background: "#F7F8FA", border: "1px solid rgba(0,0,0,0.09)", borderRadius: 9, fontSize: 13, color: NAVY, fontFamily: "inherit", outline: "none" }}
                    onFocus={e => { e.target.style.borderColor = TEAL; e.target.style.boxShadow = `0 0 0 3px rgba(50,179,146,0.1)`; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(0,0,0,0.09)"; e.target.style.boxShadow = "none"; }} />
                </div>
                <button onClick={() => fetchSheet(sheetUrl)} disabled={!sheetUrl || loading} className="btn-primary" style={{ padding: "10px 20px", fontSize: 13, opacity: !sheetUrl || loading ? 0.55 : 1 }}>
                  {loading ? <><RefreshCw size={13} style={{ animation: "spin 1s linear infinite" }} /> Loading…</> : "Connect"}
                </button>
                <button onClick={() => { setData(DEMO_DATA); setShowAdmin(false); setResult(null); setNotFound(false); }} className="btn-glass" style={{ padding: "10px 16px", fontSize: 13 }}>
                  Reset to Demo
                </button>
              </div>
              {error && (
                <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 7, padding: "9px 13px", background: "#FFF2F2", border: "1px solid rgba(220,38,38,0.2)", borderRadius: 9 }}>
                  <AlertCircle size={13} color="#DC2626" />
                  <span style={{ fontSize: 12, color: "#DC2626" }}>{error}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 640px) {
          .result-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

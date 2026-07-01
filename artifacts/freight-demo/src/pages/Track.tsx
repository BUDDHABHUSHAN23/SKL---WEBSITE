import { useState, useCallback } from "react";
import Papa from "papaparse";
import { Search, MapPin, Truck, CheckCircle2, Clock, Navigation, FileSpreadsheet, Link2, RefreshCw, ChevronRight, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NAVY = "#1A1A2E";
const TEAL = "#32B392";
const BODY = "#4A5568";
const MUTED = "rgba(26,26,46,0.38)";
const LOW = "rgba(26,26,46,0.28)";

// ── Demo data (matches expected Excel/Sheets format) ──────────────
const DEMO_DATA: ShipmentRow[] = [
  { id: "BTG-2024-001", origin: "Mumbai, MH",   destination: "Delhi, NCR",       status: "In Transit", location: "Jaipur, RJ",      driver: "Rajesh Kumar",  vehicle: "MH 04 AB 1234", vehicleType: "32ft Container", eta: "Oct 26, 2024", progress: 68, type: "FTL" },
  { id: "BTG-2024-002", origin: "Delhi, NCR",   destination: "Pune, MH",          status: "Delivered",  location: "Pune, MH",         driver: "Suresh Patel",  vehicle: "DL 01 CD 5678", vehicleType: "24ft Trailer",   eta: "Oct 24, 2024", progress: 100, type: "PTL" },
  { id: "BTG-2024-003", origin: "Chennai, TN",  destination: "Hyderabad, TS",     status: "Picked Up",  location: "Chennai, TN",      driver: "Ramesh Nair",   vehicle: "TN 22 XY 9999", vehicleType: "14ft Reefer",    eta: "Oct 27, 2024", progress: 25, type: "Cold Chain" },
  { id: "BTG-2024-004", origin: "Kolkata, WB",  destination: "Bengaluru, KA",     status: "In Transit", location: "Vijayawada, AP",   driver: "Arjun Das",     vehicle: "WB 08 GH 3344", vehicleType: "32ft Container", eta: "Oct 28, 2024", progress: 55, type: "FTL" },
  { id: "BTG-2024-005", origin: "Ahmedabad, GJ",destination: "Mumbai, MH",        status: "Booked",     location: "Ahmedabad, GJ",    driver: "Pending",       vehicle: "TBD",           vehicleType: "20ft Open",      eta: "Oct 26, 2024", progress: 5,  type: "Express" },
  { id: "BTG-2024-006", origin: "Jaipur, RJ",   destination: "Nagpur, MH",        status: "In Transit", location: "Kota, RJ",         driver: "Mukesh Singh",  vehicle: "RJ 14 MN 7788", vehicleType: "24ft Trailer",   eta: "Oct 27, 2024", progress: 38, type: "PTL" },
];

interface ShipmentRow {
  id: string;
  origin: string;
  destination: string;
  status: string;
  location: string;
  driver: string;
  vehicle: string;
  vehicleType: string;
  eta: string;
  progress: number;
  type: string;
}

const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> = {
  "Booked":     { bg: "#F0F7FF", text: "#1D4ED8", dot: "#3B82F6" },
  "Picked Up":  { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316" },
  "In Transit": { bg: "#F0FBF7", text: "#065F46", dot: TEAL },
  "Delivered":  { bg: "#F0FFF4", text: "#166534", dot: "#16A34A" },
};

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_COLORS[status] ?? { bg: "#F4F6F8", text: "#4A5568", dot: "#9CA3AF" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 100, background: s.bg, fontSize: 11.5, fontWeight: 600, color: s.text }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
      {status}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div style={{ height: 4, background: "rgba(0,0,0,0.07)", borderRadius: 2, overflow: "hidden", width: "100%" }}>
      <div style={{ height: "100%", width: `${value}%`, background: value === 100 ? "#16A34A" : TEAL, borderRadius: 2, transition: "width 0.8s ease" }} />
    </div>
  );
}

function parseSheetRow(row: Record<string, string>, index: number): ShipmentRow {
  return {
    id:          row["ID"] || row["Tracking ID"] || row["id"] || `ROW-${index + 1}`,
    origin:      row["Origin"] || row["origin"] || row["From"] || "—",
    destination: row["Destination"] || row["destination"] || row["To"] || "—",
    status:      row["Status"] || row["status"] || "Unknown",
    location:    row["Current Location"] || row["Location"] || row["location"] || "—",
    driver:      row["Driver"] || row["driver"] || "—",
    vehicle:     row["Vehicle"] || row["vehicle"] || row["Truck No"] || "—",
    vehicleType: row["Vehicle Type"] || row["Type"] || "—",
    eta:         row["ETA"] || row["eta"] || "—",
    progress:    parseInt(row["Progress"] || row["progress"] || "0", 10) || 0,
    type:        row["Load Type"] || row["type"] || row["Type"] || "FTL",
  };
}

const STEPS_FOR = (s: ShipmentRow) => [
  { label: "Booked",        completed: ["Picked Up","In Transit","Delivered"].includes(s.status) || s.status === "Booked", active: s.status === "Booked" && s.progress < 10 },
  { label: "Truck Assigned",completed: ["Picked Up","In Transit","Delivered"].includes(s.status), active: false },
  { label: "Picked Up",     completed: ["In Transit","Delivered"].includes(s.status), active: s.status === "Picked Up" },
  { label: "In Transit",    completed: s.status === "Delivered", active: s.status === "In Transit" },
  { label: "Delivered",     completed: s.status === "Delivered", active: false },
];

export default function Track() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ShipmentRow | null>(null);
  const [data, setData] = useState<ShipmentRow[]>(DEMO_DATA);
  const [sheetUrl, setSheetUrl] = useState("");
  const [showConnect, setShowConnect] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [source, setSource] = useState<"demo" | "sheet">("demo");

  const fetchSheet = useCallback(async (url: string) => {
    setLoading(true); setError("");
    try {
      // Convert Google Sheets share URL to CSV export URL if needed
      let csvUrl = url;
      const sheetMatch = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (sheetMatch) {
        const gidMatch = url.match(/[?&]gid=(\d+)/);
        const gid = gidMatch ? gidMatch[1] : "0";
        csvUrl = `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv&gid=${gid}`;
      }
      const res = await fetch(csvUrl);
      if (!res.ok) throw new Error("Could not fetch sheet — make sure it is published to the web.");
      const text = await res.text();
      const parsed = Papa.parse<Record<string,string>>(text, { header: true, skipEmptyLines: true });
      if (!parsed.data.length) throw new Error("Sheet appears to be empty or unrecognized format.");
      setData(parsed.data.map(parseSheetRow));
      setSource("sheet");
      setShowConnect(false);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error. Please check the URL.");
    } finally {
      setLoading(false);
    }
  }, []);

  const filtered = data.filter(s =>
    query === "" ||
    s.id.toLowerCase().includes(query.toLowerCase()) ||
    s.origin.toLowerCase().includes(query.toLowerCase()) ||
    s.destination.toLowerCase().includes(query.toLowerCase()) ||
    s.status.toLowerCase().includes(query.toLowerCase()) ||
    s.driver.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 40px 100px", width: "100%" }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: 36 }}>
        <span className="chip" style={{ marginBottom: 16, display: "inline-flex" }}>LIVE TRACKING</span>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginTop: 12 }}>
          <div>
            <h1 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 900, letterSpacing: "-2px", color: NAVY, marginBottom: 8 }}>
              Track Shipments
            </h1>
            <p style={{ fontSize: 15, color: BODY }}>
              {source === "sheet"
                ? `Live data from your connected spreadsheet · ${data.length} shipments`
                : `Showing demo data · ${data.length} shipments`}
            </p>
          </div>

          {/* Connect button */}
          <button
            onClick={() => setShowConnect(!showConnect)}
            style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 18px", background: source === "sheet" ? "#F0FBF7" : "#fff", border: `1px solid ${source === "sheet" ? "rgba(50,179,146,0.35)" : "rgba(0,0,0,0.1)"}`, borderRadius: 100, fontSize: 13, fontWeight: 600, color: source === "sheet" ? TEAL : NAVY, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s ease" }}>
            {source === "sheet" ? <RefreshCw size={13} /> : <FileSpreadsheet size={13} />}
            {source === "sheet" ? "Reconnect Sheet" : "Connect Your Excel / Sheet"}
          </button>
        </div>
      </motion.div>

      {/* Connect sheet panel */}
      <AnimatePresence>
        {showConnect && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} style={{ marginBottom: 28 }}>
            <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.08)", borderRadius: 16, padding: "28px 28px 24px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 20 }}>
                <div style={{ width: 40, height: 40, borderRadius: 11, background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Link2 size={17} color={TEAL} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Connect Your Google Sheet or Excel</h3>
                  <p style={{ fontSize: 13, color: BODY, lineHeight: 1.6 }}>
                    Paste your Google Sheets URL below. Make sure to publish it: <strong>File → Share → Publish to web → CSV</strong>.<br />
                    Expected columns: <code style={{ background: "#F0F4F8", padding: "1px 5px", borderRadius: 3, fontSize: 11.5 }}>ID, Origin, Destination, Status, Current Location, Driver, Vehicle, ETA, Progress, Load Type</code>
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ position: "relative", flex: 1 }}>
                  <Link2 size={13} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: MUTED, pointerEvents: "none" }} />
                  <input
                    type="url"
                    value={sheetUrl}
                    onChange={e => setSheetUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/..."
                    style={{ width: "100%", paddingLeft: 38, padding: "11px 16px 11px 36px", background: "#F7F8FA", border: "1px solid rgba(0,0,0,0.1)", borderRadius: 10, fontSize: 13.5, color: NAVY, fontFamily: "inherit", outline: "none", transition: "border 0.2s" }}
                    onFocus={e => { e.target.style.borderColor = TEAL; e.target.style.boxShadow = `0 0 0 3px rgba(50,179,146,0.1)`; }}
                    onBlur={e => { e.target.style.borderColor = "rgba(0,0,0,0.1)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>
                <button
                  onClick={() => fetchSheet(sheetUrl)}
                  disabled={!sheetUrl || loading}
                  className="btn-primary"
                  style={{ padding: "11px 22px", fontSize: 13.5, whiteSpace: "nowrap", opacity: !sheetUrl || loading ? 0.55 : 1 }}>
                  {loading ? "Loading…" : "Connect"}
                </button>
                <button onClick={() => { setData(DEMO_DATA); setSource("demo"); setShowConnect(false); }} className="btn-glass" style={{ padding: "11px 18px", fontSize: 13 }}>
                  Use Demo
                </button>
              </div>

              {error && (
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 7, padding: "10px 14px", background: "#FFF2F2", border: "1px solid rgba(220,38,38,0.2)", borderRadius: 9 }}>
                  <AlertCircle size={14} color="#DC2626" />
                  <span style={{ fontSize: 12.5, color: "#DC2626" }}>{error}</span>
                </div>
              )}

              <div style={{ marginTop: 16, padding: "12px 14px", background: "#F0FBF7", border: "1px solid rgba(50,179,146,0.15)", borderRadius: 10 }}>
                <p style={{ fontSize: 11.5, color: BODY, lineHeight: 1.65 }}>
                  💡 <strong>Tip:</strong> In Google Sheets, go to <strong>File → Share → Publish to web</strong>, select your sheet, choose <strong>Comma-separated values (.csv)</strong>, and click Publish. Copy that URL here. Your data will refresh every time you reload this page.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: MUTED, pointerEvents: "none" }} />
          <input
            type="text"
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(null); }}
            placeholder="Search by ID, route, driver, or status…"
            style={{ width: "100%", paddingLeft: 42, padding: "12px 16px 12px 42px", background: "#fff", border: "1px solid rgba(0,0,0,0.09)", borderRadius: 12, fontSize: 14, color: NAVY, fontFamily: "inherit", outline: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
            onFocus={e => { e.target.style.borderColor = TEAL; e.target.style.boxShadow = `0 0 0 3px rgba(50,179,146,0.1)`; }}
            onBlur={e => { e.target.style.borderColor = "rgba(0,0,0,0.09)"; e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"; }}
          />
        </div>
        {source === "sheet" && (
          <button onClick={() => fetchSheet(sheetUrl)} style={{ display: "flex", alignItems: "center", gap: 6, padding: "12px 18px", background: "#fff", border: "1px solid rgba(0,0,0,0.09)", borderRadius: 12, fontSize: 13, color: BODY, cursor: "pointer", fontFamily: "inherit" }}>
            <RefreshCw size={13} /> Refresh
          </button>
        )}
      </div>

      {/* Shipment table */}
      <motion.div layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div style={{ background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.05)", marginBottom: 28 }}>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr 1fr 100px 130px 90px 32px", gap: 0, padding: "12px 20px", borderBottom: "1px solid rgba(0,0,0,0.07)", background: "#FAFAFB" }}>
            {["Tracking ID", "Route", "Current Location", "Type", "Status", "ETA", ""].map(h => (
              <div key={h} style={{ fontSize: 10.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: LOW }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          {filtered.length === 0 ? (
            <div style={{ padding: "48px 20px", textAlign: "center", color: MUTED, fontSize: 14 }}>
              No shipments match your search.
            </div>
          ) : filtered.map((s, i) => (
            <motion.div key={s.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}>
              <div
                onClick={() => setSelected(selected?.id === s.id ? null : s)}
                style={{ display: "grid", gridTemplateColumns: "140px 1fr 1fr 100px 130px 90px 32px", gap: 0, padding: "16px 20px", borderBottom: "1px solid rgba(0,0,0,0.05)", cursor: "pointer", background: selected?.id === s.id ? "#F0FBF7" : "transparent", transition: "background 0.15s ease" }}
                onMouseEnter={e => { if (selected?.id !== s.id) (e.currentTarget as HTMLElement).style.background = "#FAFAFB"; }}
                onMouseLeave={e => { if (selected?.id !== s.id) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: NAVY, fontVariantNumeric: "tabular-nums" }}>{s.id}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: NAVY }}>{s.origin}</div>
                  <div style={{ fontSize: 11.5, color: MUTED, marginTop: 2 }}>→ {s.destination}</div>
                </div>
                <div>
                  <div style={{ fontSize: 13, color: BODY }}>{s.location}</div>
                  <div style={{ marginTop: 5 }}><ProgressBar value={s.progress} /></div>
                </div>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: MUTED }}>{s.type}</div>
                <div><StatusBadge status={s.status} /></div>
                <div style={{ fontSize: 12, color: MUTED }}>{s.eta}</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}>
                  <ChevronRight size={14} color={MUTED} style={{ transform: selected?.id === s.id ? "rotate(90deg)" : "rotate(0)", transition: "transform 0.2s" }} />
                </div>
              </div>

              {/* Expanded detail */}
              <AnimatePresence>
                {selected?.id === s.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.25,0.46,0.45,0.94] }} style={{ overflow: "hidden" }}>
                    <div style={{ padding: "24px 20px 28px", background: "#F9FFFE", borderTop: "1px solid rgba(50,179,146,0.1)", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                        {/* Stepper */}
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: MUTED, marginBottom: 18 }}>Journey Progress</div>
                          <div style={{ position: "relative" }}>
                            <div style={{ position: "absolute", top: 16, left: 16, right: 16, height: 2, background: "rgba(0,0,0,0.07)", borderRadius: 1 }} />
                            <div style={{ position: "absolute", top: 16, left: 16, width: `${s.progress}%`, maxWidth: "calc(100% - 32px)", height: 2, background: TEAL, borderRadius: 1, transition: "width 0.8s ease" }} />
                            <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
                              {STEPS_FOR(s).map((step, j) => (
                                <div key={j} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 56 }}>
                                  <div style={{
                                    width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, zIndex: 1, flexShrink: 0,
                                    background: step.active ? TEAL : step.completed ? "#F0FBF7" : "#F4F6F8",
                                    border: step.active ? `2px solid ${TEAL}` : step.completed ? `1px solid rgba(50,179,146,0.4)` : "1px solid rgba(0,0,0,0.08)",
                                    boxShadow: step.active ? `0 0 12px rgba(50,179,146,0.4)` : "none",
                                    transform: step.active ? "scale(1.1)" : "scale(1)",
                                    transition: "all 0.3s ease",
                                  }}>
                                    {step.active ? <Truck size={14} color="white" /> :
                                     step.completed ? <CheckCircle2 size={14} color={TEAL} /> :
                                     <Clock size={14} color="rgba(26,26,46,0.2)" />}
                                  </div>
                                  <div style={{ fontSize: 9.5, fontWeight: 600, textAlign: "center", color: step.active ? NAVY : step.completed ? BODY : MUTED, lineHeight: 1.3 }}>{step.label}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Details */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                          {[
                            { icon: MapPin, label: "Origin", val: s.origin, color: NAVY2 },
                            { icon: Navigation, label: "Destination", val: s.destination, color: "#D97706" },
                            { icon: Truck, label: "Driver", val: s.driver, color: TEAL },
                            { icon: Clock, label: "Vehicle", val: s.vehicle, color: NAVY },
                          ].map(({ icon: Icon, label, val, color }) => (
                            <div key={label} style={{ padding: "12px 14px", background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 12 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 5 }}>
                                <Icon size={12} color={color} />
                                <span style={{ fontSize: 9.5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: LOW }}>{label}</span>
                              </div>
                              <div style={{ fontSize: 13, fontWeight: 600, color: NAVY }}>{val}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Sheet format guide */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <div style={{ padding: "18px 22px", background: "#fff", border: "1px solid rgba(0,0,0,0.07)", borderRadius: 12, display: "flex", alignItems: "flex-start", gap: 12 }}>
          <FileSpreadsheet size={16} color={TEAL} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 4 }}>Connect your Excel sheet for live tracking</div>
            <div style={{ fontSize: 12, color: BODY, lineHeight: 1.65 }}>
              Export your Excel file as CSV or use Google Sheets. Required columns: <strong>ID</strong>, <strong>Origin</strong>, <strong>Destination</strong>, <strong>Status</strong>, <strong>Current Location</strong>, <strong>Driver</strong>, <strong>Vehicle</strong>, <strong>ETA</strong>, <strong>Progress</strong> (0–100). Click "Connect Your Excel / Sheet" above to link your live data.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

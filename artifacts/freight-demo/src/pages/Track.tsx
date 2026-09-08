import {
  type Shipment,
  type ShipmentStatus,
  findByCode,
  lookupShipmentRemote,
  parseFile,
  parseWorkbook,
} from '@/lib/shipments';
import { usePageMeta } from '@/lib/usePageMeta';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Link2,
  Lock,
  MapPin,
  Navigation,
  RefreshCw,
  RotateCcw,
  Search,
  Shield,
  ShieldCheck,
  Truck,
  Upload,
} from 'lucide-react';
import { useCallback, useMemo, useRef, useState } from 'react';
import * as XLSX from 'xlsx';

// When VITE_TRACK_API_URL is set (see docs/google-apps-script/README.md),
// the Track page runs in "live" mode: each lookup queries the deployed
// Apps Script endpoint and returns only the matching shipment. When it is
// not set, the page falls back to the offline demo / Excel-upload flow.
const REMOTE_TRACK_URL = (import.meta.env.VITE_TRACK_API_URL as string | undefined) ?? '';

const NAVY = '#1A1A2E';
const NAVY2 = '#29488C';
const TEAL = '#32B392';
const BODY = '#4A5568';
const MUTED = 'rgba(26,26,46,0.38)';
const LOW = 'rgba(26,26,46,0.26)';

const STORAGE_KEY = 'skl-shipments-v1';

// ─── ADMIN PASSPHRASE ────────────────────────────────────────
// Set VITE_ADMIN_PASS at build time to enable the coordinator area.
// Note: this is a client-side site, so the passphrase is visible
// in the compiled JS bundle. It gates the coordinator UI only,
// not the shipment data itself.
const ADMIN_PASS = (import.meta.env.VITE_ADMIN_PASS as string | undefined)?.trim() ?? '';
const UNLOCK_KEY = 'skl-admin-unlocked-v1';

/* ── Sample data (shape matches the real Excel) ──────────────── */
const SAMPLE: Shipment[] = [
  {
    code: 'SKL-DEMO01',
    lrNo: '5418',
    date: '10/04/2026',
    from: 'VASAI',
    to: 'MANGALORE',
    vehicleNo: 'KL05AX7286',
    status: 'Delivered',
    currentLocation: 'MANGALORE',
    deliveredOn: '13/04',
    sourceSheet: 'APRIL 26 (demo)',
    checkpoints: [
      { day: 1, raw: 'PUNE 11/04', location: 'PUNE', date: '11/04', isUnload: false },
      { day: 2, raw: 'UDAPI 13/04', location: 'UDAPI', date: '13/04', isUnload: false },
      { day: 3, raw: 'UNLOAD 13/04', location: '', date: '13/04', isUnload: true },
    ],
  },
  {
    code: 'SKL-DEMO02',
    lrNo: '5443',
    date: '22/04/2026',
    from: 'VASAI',
    to: 'PUNE',
    vehicleNo: 'MH11PQ1152',
    status: 'In Transit',
    currentLocation: 'PUNE',
    deliveredOn: null,
    sourceSheet: 'APRIL 26 (demo)',
    checkpoints: [{ day: 1, raw: 'PUNE 22/04', location: 'PUNE', date: '22/04', isUnload: false }],
  },
  {
    code: 'SKL-DEMO03',
    lrNo: '5550',
    date: '05/06/2026',
    from: 'BHIWANDI',
    to: 'VADODARA',
    vehicleNo: 'MH48CB4311',
    status: 'Booked',
    currentLocation: 'BHIWANDI',
    deliveredOn: null,
    sourceSheet: 'JUNE 26 (demo)',
    checkpoints: [],
  },
];

const STATUS_CFG: Record<ShipmentStatus, { bg: string; text: string; dot: string }> = {
  Booked: { bg: '#EFF6FF', text: '#1D4ED8', dot: '#3B82F6' },
  'In Transit': { bg: '#F0FBF7', text: '#065F46', dot: TEAL },
  Delivered: { bg: '#F0FFF4', text: '#166534', dot: '#16A34A' },
};

/* ── LocalStorage persistence ────────────────────────────────── */
function loadStored(): Shipment[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    /* ignore malformed storage */
  }
  return null;
}
function saveStored(rows: Shipment[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch {
    /* quota exceeded — data too big to persist, that's ok */
  }
}
function clearStored() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/* ══════════════════════════════════════════════════════════════
   RESULT CARD
   ══════════════════════════════════════════════════════════════ */
function ResultCard({ s, onReset }: { s: Shipment; onReset: () => void }) {
  const cfg = STATUS_CFG[s.status];
  const [copied, setCopied] = useState(false);

  // Progress: booked=5%, per-checkpoint step, delivered=100%
  const progress =
    s.status === 'Delivered'
      ? 100
      : s.checkpoints.length === 0
        ? 5
        : Math.min(90, 15 + s.checkpoints.length * 18);

  const copyCode = () => {
    navigator.clipboard?.writeText(s.code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: MUTED,
              marginBottom: 5,
            }}
          >
            Tracking Result
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: NAVY, letterSpacing: '-0.5px' }}>
              {s.code}
            </div>
            <button
              onClick={copyCode}
              title="Copy code"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '3px 8px',
                background: copied ? '#F0FBF7' : 'transparent',
                border: `1px solid ${copied ? 'rgba(50,179,146,0.35)' : 'rgba(0,0,0,0.09)'}`,
                borderRadius: 8,
                fontSize: 11,
                color: copied ? TEAL : MUTED,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>
            LR NO: <strong style={{ color: BODY }}>{s.lrNo}</strong>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 14px',
              borderRadius: 100,
              background: cfg.bg,
              fontSize: 13,
              fontWeight: 700,
              color: cfg.text,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: cfg.dot,
                flexShrink: 0,
              }}
            />
            {s.status}
          </span>
          <button
            onClick={onReset}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 14px',
              background: 'transparent',
              border: '1px solid rgba(0,0,0,0.1)',
              borderRadius: 100,
              fontSize: 12.5,
              color: MUTED,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            <RotateCcw size={12} /> Track another
          </button>
        </div>
      </div>

      {/* Journey card */}
      <div
        style={{
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.07)',
          borderRadius: 20,
          padding: '32px 36px',
          marginBottom: 20,
          boxShadow: '0 4px 24px rgba(0,0,0,0.05)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: MUTED,
            }}
          >
            Journey Progress
          </div>
          <div style={{ fontSize: 11, color: MUTED }}>
            Booked on <strong style={{ color: BODY }}>{s.date || '—'}</strong>
          </div>
        </div>

        {/* Progress bar */}
        <div
          style={{
            position: 'relative',
            height: 4,
            background: 'rgba(0,0,0,0.06)',
            borderRadius: 2,
            marginBottom: 28,
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: s.status === 'Delivered' ? '#16A34A' : TEAL,
              borderRadius: 2,
            }}
          />
        </div>

        {/* Timeline of checkpoints */}
        <Timeline s={s} />

        {/* Current location banner */}
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 18px',
            background: s.status === 'Delivered' ? '#F0FFF4' : '#F0FBF7',
            border: `1px solid ${s.status === 'Delivered' ? 'rgba(22,163,74,0.2)' : 'rgba(50,179,146,0.2)'}`,
            borderRadius: 12,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: s.status === 'Delivered' ? '#16A34A' : TEAL,
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: 13.5, color: BODY }}>
            <strong style={{ color: NAVY, fontWeight: 700 }}>
              {s.status === 'Delivered' ? 'Delivered at:' : 'Current location:'}
            </strong>{' '}
            {s.currentLocation}
          </span>
          {s.deliveredOn && (
            <span style={{ marginLeft: 'auto', fontSize: 12, color: MUTED }}>
              Unloaded: <strong style={{ color: NAVY }}>{s.deliveredOn}</strong>
            </span>
          )}
        </div>
      </div>

      {/* Details grid */}
      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}
        className="details-grid"
      >
        {/* Route */}
        <div
          style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.07)',
            borderRadius: 20,
            padding: '28px 28px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: MUTED,
              marginBottom: 22,
            }}
          >
            Route
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', paddingBottom: 20 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: '#EFF6FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <MapPin size={16} color={NAVY2} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: MUTED,
                    marginBottom: 4,
                  }}
                >
                  From
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{s.from || '—'}</div>
              </div>
            </div>
            <div
              style={{
                marginLeft: 19,
                width: 1,
                height: 24,
                background: 'rgba(0,0,0,0.07)',
                marginBottom: 4,
              }}
            />
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', paddingTop: 4 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: '#FFF7ED',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Navigation size={16} color="#D97706" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: MUTED,
                    marginBottom: 4,
                  }}
                >
                  To
                </div>
                <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{s.to || '—'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle */}
        <div
          style={{
            background: '#fff',
            border: '1px solid rgba(0,0,0,0.07)',
            borderRadius: 20,
            padding: '28px 28px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: MUTED,
              marginBottom: 22,
            }}
          >
            Vehicle
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 12,
                background: '#F0F4FA',
                border: '1px solid rgba(41,72,140,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Truck size={20} color={NAVY2} />
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: MUTED,
                  marginBottom: 3,
                }}
              >
                Vehicle No
              </div>
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: NAVY,
                  letterSpacing: '0.05em',
                  fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace',
                }}
              >
                {s.vehicleNo || 'TBD'}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 20,
              paddingTop: 18,
              borderTop: '1px solid rgba(0,0,0,0.06)',
              fontSize: 12.5,
              color: BODY,
              lineHeight: 1.6,
            }}
          >
            Data source: <strong style={{ color: NAVY }}>{s.sourceSheet}</strong>
          </div>
        </div>
      </div>

      {/* Support footer */}
      <div
        style={{
          padding: '16px 22px',
          background: '#fff',
          border: '1px solid rgba(0,0,0,0.06)',
          borderRadius: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
        }}
      >
        <div style={{ fontSize: 13, color: BODY }}>
          Need help? Contact your Shree Krishna Logistics coordinator or reach us at{' '}
          <strong style={{ color: NAVY }}>+91 98191 21717</strong>
        </div>
        <a
          href="/contact"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            fontSize: 13,
            fontWeight: 600,
            color: TEAL,
            textDecoration: 'none',
          }}
        >
          Contact Support <ArrowRight size={13} />
        </a>
      </div>
    </motion.div>
  );
}

/* ── Timeline: origin + each checkpoint + destination ────────── */
function Timeline({ s }: { s: Shipment }) {
  const items = useMemo(() => {
    const list: Array<{ label: string; sub: string; state: 'done' | 'active' | 'pending' }> = [];
    list.push({
      label: s.from || 'Origin',
      sub: 'Picked up',
      state: s.checkpoints.length > 0 || s.status !== 'Booked' ? 'done' : 'active',
    });
    for (const cp of s.checkpoints) {
      if (cp.isUnload) {
        list.push({ label: 'Unloaded', sub: cp.date || '', state: 'done' });
      } else {
        list.push({ label: cp.location || `Day ${cp.day}`, sub: cp.date || '', state: 'done' });
      }
    }
    // final destination step, if not already unloaded
    if (s.status !== 'Delivered') {
      list.push({
        label: s.to || 'Destination',
        sub: 'In transit',
        state: s.checkpoints.length === 0 ? 'pending' : 'active',
      });
    }
    return list;
  }, [s]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {items.map((it, i) => {
        const isLast = i === items.length - 1;
        const iconBg = it.state === 'active' ? TEAL : it.state === 'done' ? '#F0FBF7' : '#F4F6F8';
        const iconBorder =
          it.state === 'active'
            ? TEAL
            : it.state === 'done'
              ? 'rgba(50,179,146,0.4)'
              : 'rgba(0,0,0,0.09)';
        return (
          <div key={i} style={{ display: 'flex', gap: 14, position: 'relative' }}>
            {/* Icon column with connector line */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: iconBg,
                  border: `1.5px solid ${iconBorder}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: it.state === 'active' ? `0 0 12px rgba(50,179,146,0.35)` : 'none',
                }}
              >
                {it.state === 'active' ? (
                  <Truck size={14} color="white" />
                ) : it.state === 'done' ? (
                  <CheckCircle2 size={14} color={TEAL} />
                ) : (
                  <Clock size={14} color="rgba(26,26,46,0.3)" />
                )}
              </div>
              {!isLast && (
                <div
                  style={{
                    width: 1.5,
                    flex: 1,
                    minHeight: 24,
                    background: it.state === 'done' ? 'rgba(50,179,146,0.35)' : 'rgba(0,0,0,0.08)',
                    marginTop: 4,
                    marginBottom: 4,
                  }}
                />
              )}
            </div>
            {/* Text */}
            <div style={{ paddingBottom: isLast ? 0 : 20, paddingTop: 4, flex: 1 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: it.state === 'pending' ? MUTED : NAVY,
                }}
              >
                {it.label}
              </div>
              {it.sub && <div style={{ fontSize: 12, color: MUTED, marginTop: 2 }}>{it.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════════════════════ */
export default function Track() {
  usePageMeta(
    'Track a Shipment',
    'Enter the delivery code from your Shree Krishna Logistics coordinator to see the live status of your shipment.',
  );
  const [input, setInput] = useState('');
  const [result, setResult] = useState<Shipment | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [data, setData] = useState<Shipment[]>(() => loadStored() ?? SAMPLE);
  const [isLive, setIsLive] = useState(() => !!REMOTE_TRACK_URL || loadStored() !== null);
  const [sheetUrl, setSheetUrl] = useState('');
  const [showAdmin, setShowAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(UNLOCK_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const tryUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (ADMIN_PASS && passInput === ADMIN_PASS) {
      setUnlocked(true);
      setPassError(false);
      setPassInput('');
      try {
        localStorage.setItem(UNLOCK_KEY, '1');
      } catch {
        /* ignore */
      }
    } else {
      setPassError(true);
    }
  };

  const lockAdmin = () => {
    setUnlocked(false);
    setShowAdmin(false);
    try {
      localStorage.removeItem(UNLOCK_KEY);
    } catch {
      /* ignore */
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (REMOTE_TRACK_URL) {
      setLoading(true);
      try {
        const found = await lookupShipmentRemote(REMOTE_TRACK_URL, input);
        if (found) {
          setResult(found);
          setNotFound(false);
        } else {
          setResult(null);
          setNotFound(true);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Lookup failed.');
        setResult(null);
        setNotFound(false);
      } finally {
        setLoading(false);
      }
      return;
    }
    const found = findByCode(data, input);
    if (found) {
      setResult(found);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const handleReset = () => {
    setResult(null);
    setNotFound(false);
    setInput('');
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  const applyData = (rows: Shipment[]) => {
    if (rows.length === 0) throw new Error('No shipments found in this file.');
    setData(rows);
    setIsLive(true);
    saveStored(rows);
    setShowAdmin(false);
    setResult(null);
    setNotFound(false);
  };

  const handleFile = async (file: File) => {
    setLoading(true);
    setError('');
    try {
      applyData(await parseFile(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not read file.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSheet = useCallback(async (url: string) => {
    setLoading(true);
    setError('');
    try {
      let csvUrl = url;
      const sheetMatch = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (sheetMatch) {
        const gidMatch = url.match(/[?&]gid=(\d+)/);
        csvUrl = `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv&gid=${gidMatch ? gidMatch[1] : '0'}`;
      }
      const res = await fetch(csvUrl);
      if (!res.ok)
        throw new Error('Could not fetch — make sure the sheet is published to the web.');
      const text = await res.text();
      // Treat CSV as a one-sheet workbook so parseWorkbook can handle it uniformly
      const wb = XLSX.read(text, { type: 'string' });
      // Rename the auto-generated sheet so it shows nicely in the UI
      const first = wb.SheetNames[0];
      if (first) {
        wb.Sheets['Google Sheet'] = wb.Sheets[first];
        delete wb.Sheets[first];
        wb.SheetNames[0] = 'Google Sheet';
      }
      applyData(parseWorkbook(wb));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error.');
    } finally {
      setLoading(false);
    }
  }, []);

  const resetToDemo = () => {
    const ok = window.confirm(
      'Reset to demo data?\n\nThis will remove all live shipments loaded on this device. ' +
        'The original Excel/Google Sheet is untouched — you can re-upload it any time.',
    );
    if (!ok) return;
    setData(SAMPLE);
    setIsLive(false);
    clearStored();
    setShowAdmin(false);
    setResult(null);
    setNotFound(false);
  };

  return (
    <div
      className="track-page"
      style={{ maxWidth: 860, margin: '0 auto', padding: '64px 40px 100px', width: '100%' }}
    >
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <span className="chip" style={{ marginBottom: 16, display: 'inline-flex' }}>
          <span className="pulse-dot" /> {isLive ? 'LIVE TRACKING' : 'DEMO MODE'}
        </span>
        <h1
          style={{
            fontSize: 'clamp(32px,5vw,60px)',
            fontWeight: 900,
            letterSpacing: '-2.5px',
            color: NAVY,
            marginTop: 14,
            marginBottom: 14,
            lineHeight: 1.05,
          }}
        >
          Track Your Shipment
        </h1>
        <p style={{ fontSize: 16, color: BODY, lineHeight: 1.65, maxWidth: 480, margin: '0 auto' }}>
          Enter the delivery code shared by your Shree Krishna Logistics coordinator to see your
          shipment's live status.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!result && (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: 20,
                padding: '36px 36px 32px',
                boxShadow: '0 8px 40px rgba(0,0,0,0.07)',
                marginBottom: 16,
              }}
            >
              <form onSubmit={handleTrack}>
                <label
                  style={{
                    display: 'block',
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: MUTED,
                    marginBottom: 10,
                  }}
                >
                  Your Delivery Code
                </label>
                <div style={{ display: 'flex', gap: 10 }} className="track-input-row">
                  <div style={{ position: 'relative', flex: 1 }}>
                    <Search
                      size={16}
                      style={{
                        position: 'absolute',
                        left: 16,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: MUTED,
                        pointerEvents: 'none',
                      }}
                    />
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        setNotFound(false);
                      }}
                      placeholder="e.g. SKL-3YMN6G"
                      autoFocus
                      style={{
                        width: '100%',
                        padding: '14px 18px 14px 46px',
                        background: '#F7F8FA',
                        border: `1.5px solid ${notFound ? 'rgba(220,38,38,0.4)' : 'rgba(0,0,0,0.09)'}`,
                        borderRadius: 12,
                        fontSize: 16,
                        fontWeight: 600,
                        color: NAVY,
                        fontFamily: 'inherit',
                        outline: 'none',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = TEAL;
                        e.target.style.background = '#fff';
                        e.target.style.boxShadow = `0 0 0 3px rgba(50,179,146,0.1)`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = notFound
                          ? 'rgba(220,38,38,0.4)'
                          : 'rgba(0,0,0,0.09)';
                        e.target.style.background = '#F7F8FA';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ padding: '14px 28px', fontSize: 15, whiteSpace: 'nowrap', gap: 7 }}
                  >
                    Track <ArrowRight size={15} />
                  </button>
                </div>

                <AnimatePresence>
                  {notFound && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        marginTop: 12,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        padding: '10px 14px',
                        background: '#FFF2F2',
                        border: '1px solid rgba(220,38,38,0.2)',
                        borderRadius: 10,
                      }}
                    >
                      <AlertCircle size={14} color="#DC2626" />
                      <span style={{ fontSize: 13, color: '#DC2626' }}>
                        Code <strong>"{input}"</strong> not found. Check with your coordinator that
                        the code is correct.
                      </span>
                    </motion.div>
                  )}
                  {error && !notFound && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{
                        marginTop: 12,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 7,
                        padding: '10px 14px',
                        background: '#FFF2F2',
                        border: '1px solid rgba(220,38,38,0.2)',
                        borderRadius: 10,
                      }}
                    >
                      <AlertCircle size={14} color="#DC2626" />
                      <span style={{ fontSize: 13, color: '#DC2626' }}>{error}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              {/* Sample codes — for demo only */}
              {!isLive && (
                <div
                  style={{
                    marginTop: 22,
                    paddingTop: 18,
                    borderTop: '1px solid rgba(0,0,0,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ fontSize: 11.5, color: MUTED }}>Try a demo code:</span>
                  {SAMPLE.map((s) => (
                    <button
                      key={s.code}
                      onClick={() => {
                        setInput(s.code);
                        setNotFound(false);
                      }}
                      style={{
                        padding: '4px 12px',
                        borderRadius: 100,
                        fontSize: 11.5,
                        fontWeight: 600,
                        background: '#F0F4FA',
                        color: NAVY2,
                        border: '1px solid rgba(41,72,140,0.15)',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                      }}
                    >
                      {s.code}
                    </button>
                  ))}
                </div>
              )}

              {/* Privacy note */}
              <div
                style={{
                  marginTop: 18,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  padding: '10px 12px',
                  background: '#F7F8FA',
                  borderRadius: 8,
                }}
              >
                <Shield size={13} color={NAVY2} style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 11.5, color: BODY, lineHeight: 1.5 }}>
                  Each shipment has a unique delivery code. Only the sender and receiver who
                  received the code can view this shipment — no one else.
                </div>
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

      {/* Admin toggle — neutral copy so visitors don't see it as an upload button */}
      <div style={{ marginTop: 40, textAlign: 'center' }}>
        <button
          onClick={() => setShowAdmin(!showAdmin)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '7px 16px',
            background: 'transparent',
            border: '1px solid rgba(0,0,0,0.09)',
            borderRadius: 100,
            fontSize: 12,
            color: LOW,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          <Lock size={11} />
          Coordinator area
        </button>
      </div>

      <AnimatePresence>
        {showAdmin && !unlocked && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            style={{ marginTop: 16 }}
          >
            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: 16,
                padding: '28px',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                maxWidth: 440,
                margin: '0 auto',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: '#F7F8FA',
                    border: '1px solid rgba(0,0,0,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Lock size={15} color={NAVY2} />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: NAVY }}>
                    Coordinator sign-in
                  </div>
                  <div style={{ fontSize: 11.5, color: MUTED, marginTop: 1 }}>
                    Enter your passphrase to manage tracking data
                  </div>
                </div>
              </div>
              <form onSubmit={tryUnlock}>
                <input
                  type="password"
                  value={passInput}
                  onChange={(e) => {
                    setPassInput(e.target.value);
                    setPassError(false);
                  }}
                  placeholder="Passphrase"
                  autoFocus
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    background: '#F7F8FA',
                    border: `1.5px solid ${passError ? 'rgba(220,38,38,0.4)' : 'rgba(0,0,0,0.09)'}`,
                    borderRadius: 10,
                    fontSize: 14,
                    color: NAVY,
                    fontFamily: 'inherit',
                    outline: 'none',
                  }}
                />
                {passError && (
                  <div
                    style={{
                      marginTop: 8,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      color: '#DC2626',
                    }}
                  >
                    <AlertCircle size={12} /> Incorrect passphrase.
                  </div>
                )}
                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    marginTop: 14,
                    width: '100%',
                    justifyContent: 'center',
                    padding: '12px 20px',
                    fontSize: 14,
                  }}
                >
                  Unlock <ArrowRight size={14} />
                </button>
              </form>
              <div
                style={{
                  marginTop: 14,
                  paddingTop: 14,
                  borderTop: '1px solid rgba(0,0,0,0.06)',
                  fontSize: 11,
                  color: MUTED,
                  lineHeight: 1.55,
                }}
              >
                This area is only for the Shree Krishna Logistics coordinator who manages the
                shipment sheet. If you're a customer looking for your shipment status, use the
                delivery code you received.
              </div>
            </div>
          </motion.div>
        )}

        {showAdmin && unlocked && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            style={{ marginTop: 16 }}
          >
            <div
              style={{
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: 16,
                padding: '24px',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              }}
            >
              {/* Unlocked header with sign-out */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 20,
                  paddingBottom: 16,
                  borderBottom: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: TEAL }} />
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: NAVY }}>
                    Coordinator signed in
                  </span>
                  {isLive && (
                    <span style={{ fontSize: 11.5, color: MUTED }}>
                      · {data.length} shipments loaded
                    </span>
                  )}
                </div>
                <button
                  onClick={lockAdmin}
                  style={{
                    padding: '5px 12px',
                    background: 'transparent',
                    border: '1px solid rgba(0,0,0,0.1)',
                    borderRadius: 8,
                    fontSize: 11.5,
                    color: MUTED,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  Sign out
                </button>
              </div>
              {REMOTE_TRACK_URL ? (
                /* Live mode — backend is the Google Sheet + Apps Script. Excel upload is redundant. */
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 12,
                      padding: '14px 16px',
                      background: '#F0FBF7',
                      border: '1px solid rgba(50,179,146,0.25)',
                      borderRadius: 12,
                      marginBottom: 16,
                    }}
                  >
                    <ShieldCheck size={16} color={TEAL} style={{ flexShrink: 0, marginTop: 2 }} />
                    <div>
                      <div
                        style={{ fontSize: 13.5, fontWeight: 700, color: NAVY, marginBottom: 4 }}
                      >
                        Live mode — connected to the Google Sheet
                      </div>
                      <p style={{ fontSize: 12.5, color: BODY, lineHeight: 1.6 }}>
                        Every code entered by a customer is looked up in your{' '}
                        <strong>DAILY TRACKING</strong> Google Sheet in real time. No upload needed
                        here. Update the sheet and changes appear within ~60 seconds.
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gap: 10,
                      fontSize: 12.5,
                      color: BODY,
                      lineHeight: 1.7,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <span style={{ color: TEAL, fontWeight: 800 }}>1.</span>
                      Open the sheet — codes are auto-filled in <strong>column K</strong> for every
                      row.
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <span style={{ color: TEAL, fontWeight: 800 }}>2.</span>
                      Copy the code and share it with the sender + receiver on WhatsApp.
                    </div>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <span style={{ color: TEAL, fontWeight: 800 }}>3.</span>
                      To refill codes for new rows: in the sheet,{' '}
                      <strong>SKL Tracking → Fill delivery codes</strong>.
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Offline mode — Excel upload + published-CSV fallback. */}
                  <div style={{ marginBottom: 22 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        marginBottom: 12,
                      }}
                    >
                      <Upload size={15} color={TEAL} style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div
                          style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}
                        >
                          Option A · Upload Excel file
                        </div>
                        <p style={{ fontSize: 12.5, color: BODY, lineHeight: 1.6 }}>
                          Upload your{' '}
                          <code
                            style={{
                              background: '#F0F4F8',
                              padding: '1px 5px',
                              borderRadius: 3,
                              fontSize: 11,
                            }}
                          >
                            DAILY TRACKING.xlsx
                          </code>{' '}
                          — every monthly sheet is read automatically. Delivery codes are generated
                          for each row.
                        </p>
                      </div>
                    </div>
                    <input
                      ref={fileRef}
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleFile(f);
                        e.target.value = '';
                      }}
                      style={{ display: 'none' }}
                    />
                    <button
                      onClick={() => fileRef.current?.click()}
                      disabled={loading}
                      className="btn-primary"
                      style={{ padding: '10px 20px', fontSize: 13, opacity: loading ? 0.55 : 1 }}
                    >
                      {loading ? (
                        <>
                          <RefreshCw size={13} style={{ animation: 'spin 1s linear infinite' }} />{' '}
                          Loading…
                        </>
                      ) : (
                        <>
                          <Upload size={13} /> Choose Excel file
                        </>
                      )}
                    </button>
                  </div>

                  <div style={{ paddingTop: 22, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 12,
                        marginBottom: 12,
                      }}
                    >
                      <Link2 size={15} color={NAVY2} style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div
                          style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 4 }}
                        >
                          Option B · Google Sheet URL
                        </div>
                        <p style={{ fontSize: 12.5, color: BODY, lineHeight: 1.6 }}>
                          Publish the sheet (<strong>File → Share → Publish to web → CSV</strong>)
                          then paste the URL. Auto-refreshes on each page visit.
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
                        <Link2
                          size={12}
                          style={{
                            position: 'absolute',
                            left: 13,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: MUTED,
                            pointerEvents: 'none',
                          }}
                        />
                        <input
                          type="url"
                          value={sheetUrl}
                          onChange={(e) => setSheetUrl(e.target.value)}
                          placeholder="https://docs.google.com/spreadsheets/d/..."
                          style={{
                            width: '100%',
                            padding: '10px 14px 10px 34px',
                            background: '#F7F8FA',
                            border: '1px solid rgba(0,0,0,0.09)',
                            borderRadius: 9,
                            fontSize: 13,
                            color: NAVY,
                            fontFamily: 'inherit',
                            outline: 'none',
                          }}
                        />
                      </div>
                      <button
                        onClick={() => fetchSheet(sheetUrl)}
                        disabled={!sheetUrl || loading}
                        className="btn-primary"
                        style={{
                          padding: '10px 20px',
                          fontSize: 13,
                          opacity: !sheetUrl || loading ? 0.55 : 1,
                        }}
                      >
                        {loading ? '…' : 'Connect'}
                      </button>
                    </div>
                  </div>

                  {isLive && (
                    <div
                      style={{
                        marginTop: 22,
                        paddingTop: 18,
                        borderTop: '1px solid rgba(0,0,0,0.06)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 10,
                      }}
                    >
                      <div style={{ fontSize: 12, color: BODY }}>
                        <strong style={{ color: NAVY }}>{data.length}</strong> live shipments loaded
                        {data[0]?.sourceSheet && (
                          <>
                            {' '}
                            from{' '}
                            <strong>
                              {[...new Set(data.map((d) => d.sourceSheet))].join(', ')}
                            </strong>
                          </>
                        )}
                      </div>
                      <button
                        onClick={resetToDemo}
                        className="btn-glass"
                        style={{ padding: '8px 14px', fontSize: 12 }}
                      >
                        Reset to demo data
                      </button>
                    </div>
                  )}
                </>
              )}

              {error && (
                <div
                  style={{
                    marginTop: 14,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    padding: '9px 13px',
                    background: '#FFF2F2',
                    border: '1px solid rgba(220,38,38,0.2)',
                    borderRadius: 9,
                  }}
                >
                  <AlertCircle size={13} color="#DC2626" />
                  <span style={{ fontSize: 12, color: '#DC2626' }}>{error}</span>
                </div>
              )}

              {/* Admin: code list for sharing with sender/receiver */}
              {isLive && <CodeList data={data} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 640px) {
          .details-grid { grid-template-columns: 1fr !important; }
          .track-input-row { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}

/* ── Admin: list of LR NO → delivery code, so client can share ── */
function CodeList({ data }: { data: Shipment[] }) {
  const [copied, setCopied] = useState<string>('');
  const [filter, setFilter] = useState('');
  const filtered = useMemo(() => {
    const q = filter.trim().toUpperCase();
    if (!q) return data.slice(0, 30);
    return data
      .filter(
        (s) =>
          s.lrNo.toUpperCase().includes(q) ||
          s.code.toUpperCase().includes(q) ||
          s.to.toUpperCase().includes(q) ||
          s.from.toUpperCase().includes(q),
      )
      .slice(0, 30);
  }, [data, filter]);

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(code);
      setTimeout(() => setCopied(''), 1200);
    });
  };

  return (
    <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ fontSize: 12.5, fontWeight: 700, color: NAVY }}>Delivery codes to share</div>
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter LR, code, city…"
          style={{
            padding: '6px 10px',
            background: '#F7F8FA',
            border: '1px solid rgba(0,0,0,0.09)',
            borderRadius: 8,
            fontSize: 12,
            color: NAVY,
            fontFamily: 'inherit',
            outline: 'none',
            width: 180,
          }}
        />
      </div>
      <div
        style={{
          maxHeight: 260,
          overflowY: 'auto',
          border: '1px solid rgba(0,0,0,0.06)',
          borderRadius: 10,
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ background: '#F7F8FA', position: 'sticky', top: 0 }}>
              <th
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  color: MUTED,
                  fontWeight: 700,
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                LR NO
              </th>
              <th
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  color: MUTED,
                  fontWeight: 700,
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                Route
              </th>
              <th
                style={{
                  textAlign: 'left',
                  padding: '8px 12px',
                  color: MUTED,
                  fontWeight: 700,
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                Code
              </th>
              <th style={{ width: 40 }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.code} style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                <td style={{ padding: '8px 12px', color: BODY, fontWeight: 600 }}>{s.lrNo}</td>
                <td style={{ padding: '8px 12px', color: MUTED, fontSize: 11.5 }}>
                  {s.from} → {s.to}
                </td>
                <td
                  style={{
                    padding: '8px 12px',
                    color: NAVY,
                    fontWeight: 700,
                    fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace',
                    letterSpacing: '0.05em',
                  }}
                >
                  {s.code}
                </td>
                <td style={{ padding: '8px 12px' }}>
                  <button
                    onClick={() => copy(s.code)}
                    style={{
                      padding: 4,
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: copied === s.code ? TEAL : MUTED,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                    title="Copy code"
                  >
                    {copied === s.code ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  style={{ padding: '20px 12px', textAlign: 'center', color: MUTED, fontSize: 12 }}
                >
                  No matches
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {data.length > 30 && !filter && (
        <div style={{ marginTop: 8, fontSize: 11, color: MUTED, textAlign: 'center' }}>
          Showing 30 of {data.length}. Type in the filter to find more.
        </div>
      )}
    </div>
  );
}

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { usePageMeta } from '@/lib/usePageMeta';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  FileCheck,
  MapPin,
  Package,
  Shield,
  Star,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';

const NAVY = '#1A1A2E';
const NAVY2 = '#29488C';
const TEAL = '#32B392';
const BODY = '#4A5568';
const MUTED = 'rgba(26,26,46,0.55)';

/* ─── count-up ────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1600) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  const nodeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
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
      },
      { threshold: 0.5 },
    );
    if (nodeRef.current) obs.observe(nodeRef.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return { val, nodeRef };
}

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { val, nodeRef } = useCountUp(value);
  return (
    <div ref={nodeRef}>
      <div
        style={{
          fontSize: 36,
          fontWeight: 800,
          color: NAVY,
          letterSpacing: '-1.5px',
          lineHeight: 1,
        }}
      >
        {val.toLocaleString()}
        {suffix}
      </div>
      <div
        style={{
          marginTop: 8,
          fontSize: 11.5,
          fontWeight: 700,
          color: 'rgba(26,26,46,0.62)',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
        }}
      >
        {label}
      </div>
    </div>
  );
}

const PARTNERS = [
  'STEEL & METALS',
  'AUTO COMPONENTS',
  'FMCG',
  'CHEMICALS',
  'BUILDING MATERIALS',
  'AGRI & FOOD',
  'TEXTILES',
  'PHARMA',
  'RETAIL',
  'E-COMMERCE',
];

const WA_PHONE = '919819121717';
function waHref(text: string) {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;
}

export default function Home() {
  usePageMeta(
    'Freight broker, Navi Mumbai',
    'Trusted freight broker out of Navi Mumbai — full-truckload deliveries across 40+ Indian cities, coordinated from Vasai, Bhiwandi, Nashik, and Bhiwadi.',
  );
  const [mode, setMode] = useState<'shipper' | 'carrier'>('shipper');
  const [scrollY, setScrollY] = useState(0);
  const [heroForm, setHeroForm] = useState({
    pickup: '',
    drop: '',
    loadType: 'Full Truckload (FTL)',
  });
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  const submitHeroQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const { pickup, drop, loadType } = heroForm;
    const msg = `Hi, I'd like a freight quote.%0A%0APickup: ${pickup || '(not specified)'}%0ADrop: ${drop || '(not specified)'}%0ALoad type: ${loadType}`;
    window.open(`https://wa.me/${WA_PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  // Track scroll for parallax
  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const shipper = {
    eyebrow: 'For Shippers',
    h1: 'Moving India,',
    h2: 'Mile after mile.',
    sub: 'A trusted freight broker out of Navi Mumbai. Full-truckload deliveries across 250+ cities, coordinated end-to-end from our loading hubs in Vasai, Bhiwandi, Nashik, Bhiwadi, JNPT.',
    cta: 'Post a Load',
    ctaHref: '/quote',
    secondary: 'See how it works',
    secondaryHref: '/services',
  };
  const carrier = {
    eyebrow: 'For Carriers',
    h1: 'List Your Fleet.',
    h2: 'Earn 30% More.',
    sub: 'Partner with us to keep your trucks moving. Steady loads from our shipper network, fair rates, and on-time payments — coordinated by a single point of contact.',
    cta: 'Register Your Fleet',
    ctaHref: '/contact',
    secondary: 'Learn about carrier benefits',
    secondaryHref: '/services',
  };
  const content = mode === 'shipper' ? shipper : carrier;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="hero-section"
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 72px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
          background: '#FAFAFB',
        }}
      >
        {/* ── BACKGROUND VIDEO with scroll parallax ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            zIndex: 0,
            transform: `translateY(${scrollY * 0.35}px)`,
            willChange: 'transform',
          }}
        >
          {/* Static gradient fallback shown if the video fails to load */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, #EEF2FF 0%, #E8EEFF 55%, #F0FBF7 130%)',
            }}
          />
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onError={(e) => {
              (e.currentTarget as HTMLVideoElement).style.display = 'none';
            }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '115%',
              objectFit: 'cover',
              objectPosition: 'center',
              opacity: 0.9,
            }}
          >
            {/* Self-hosted from /public — plays first source that loads. */}
            <source src="/vid_4-2_wide_prerender_1.mp4" type="video/mp4" />
            <source src="/vid_4-1_wide_prerender_1.mp4" type="video/mp4" />
            <source src="/vid_4-3_wide_v02_1.mp4" type="video/mp4" />
          </video>
          {/* Wash so hero text stays legible over the video.
             Left side is tinted lighter (behind the headline & sub) so text
             stays readable; right side lets the video shine through more. */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(250,250,251,0.72) 0%, rgba(250,250,251,0.45) 55%, rgba(250,250,251,0.18) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Soft bottom fade so the ticker/stats section transition looks smooth */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, transparent 0%, transparent 60%, rgba(250,250,251,0.65) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Overlay — thinned so the highway video reads more strongly */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(250,250,251,0.62) 0%, rgba(250,250,251,0.55) 45%, rgba(250,250,251,0.88) 100%)',
            }}
          />
          {/* Dot grid overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
              opacity: 0.7,
            }}
          />
        </div>

        {/* Watermark text */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -52%)',
            fontSize: 'clamp(80px,14vw,180px)',
            fontWeight: 900,
            letterSpacing: '-5px',
            color: 'rgba(26,26,46,0.038)',
            whiteSpace: 'nowrap',
            userSelect: 'none',
            pointerEvents: 'none',
            zIndex: 1,
            lineHeight: 1,
          }}
        >
          BHARAT
        </div>

        {/* Thin top border */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: 'rgba(0,0,0,0.04)',
            zIndex: 2,
          }}
        />

        <div
          className="page-container"
          style={{
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 460px',
              gap: 80,
              alignItems: 'center',
            }}
            className="hero-grid"
          >
            {/* LEFT */}
            <div>
              {/* Mode toggle */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  display: 'flex',
                  gap: 0,
                  marginBottom: 40,
                  border: '1px solid rgba(0,0,0,0.1)',
                  borderRadius: 100,
                  padding: 3,
                  background: 'rgba(255,255,255,0.85)',
                  width: 'fit-content',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
                }}
              >
                {(['shipper', 'carrier'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    style={{
                      padding: '7px 20px',
                      borderRadius: 100,
                      fontSize: 12.5,
                      fontWeight: 600,
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'inherit',
                      transition: 'all 0.22s ease',
                      background: mode === m ? NAVY : 'transparent',
                      color: mode === m ? 'white' : 'rgba(26,26,46,0.42)',
                      letterSpacing: '0.01em',
                    }}
                  >
                    {m === 'shipper' ? 'I Need a Truck' : 'I Have a Truck'}
                  </button>
                ))}
              </motion.div>

              {/* Eyebrow */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode + 'e'}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="chip" style={{ marginBottom: 18, display: 'inline-flex' }}>
                    <span className="pulse-dot" /> {content.eyebrow}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Headline */}
              <AnimatePresence mode="wait">
                <motion.h1
                  key={mode + 'h'}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{
                    fontSize: 'clamp(52px,6vw,88px)',
                    fontWeight: 900,
                    lineHeight: 0.97,
                    letterSpacing: '-3.5px',
                    color: NAVY,
                    marginBottom: 8,
                  }}
                >
                  {content.h1}
                  <br />
                  <span style={{ color: NAVY2 }}>{content.h2}</span>
                </motion.h1>
              </AnimatePresence>

              {/* Sub */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={mode + 's'}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.32, delay: 0.06 }}
                  style={{
                    fontSize: 17,
                    lineHeight: 1.72,
                    color: BODY,
                    maxWidth: 490,
                    marginTop: 24,
                    marginBottom: 38,
                  }}
                >
                  {content.sub}
                </motion.p>
              </AnimatePresence>

              {/* CTAs */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode + 'c'}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 28,
                    marginBottom: 48,
                    flexWrap: 'wrap',
                  }}
                >
                  <Link href={content.ctaHref} style={{ textDecoration: 'none' }}>
                    <button
                      className="btn-primary"
                      style={{ fontSize: 15, padding: '14px 32px', gap: 8 }}
                    >
                      {content.cta} <ArrowRight size={15} />
                    </button>
                  </Link>
                  <Link href={content.secondaryHref} style={{ textDecoration: 'none' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        fontSize: 14,
                        fontWeight: 500,
                        color: 'rgba(26,26,46,0.48)',
                        cursor: 'pointer',
                        borderBottom: '1px solid rgba(26,26,46,0.16)',
                        paddingBottom: 1,
                        transition: 'color 0.2s, border-color 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.color = NAVY;
                        el.style.borderBottomColor = 'rgba(26,26,46,0.5)';
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.color = 'rgba(26,26,46,0.48)';
                        el.style.borderBottomColor = 'rgba(26,26,46,0.16)';
                      }}
                    >
                      {content.secondary} <ArrowUpRight size={13} />
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Trust */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}
              >
                {[
                  { icon: Shield, label: 'Insured Cargo' },
                  { icon: TrendingUp, label: 'Transparent Rates' },
                  { icon: CheckCircle, label: 'Every Shipment Tracked' },
                  { icon: Star, label: 'Single Point of Contact' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Icon size={13} color={TEAL} />
                    <span style={{ fontSize: 12.5, color: BODY, fontWeight: 600 }}>{label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT — clean white card */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div
                style={{
                  background: 'rgba(255,255,255,0.95)',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: 20,
                  padding: '36px 32px',
                  boxShadow: '0 24px 64px rgba(0,0,0,0.1), 0 4px 16px rgba(0,0,0,0.04)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 26,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: MUTED,
                        marginBottom: 5,
                      }}
                    >
                      Instant Quote
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: NAVY,
                        letterSpacing: '-0.5px',
                      }}
                    >
                      Get a Price on WhatsApp
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '5px 11px',
                      background: '#F0FBF7',
                      border: '1px solid rgba(50,179,146,0.3)',
                      borderRadius: 100,
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: TEAL,
                        display: 'inline-block',
                      }}
                      className="pulse-dot"
                    />
                    <span style={{ fontSize: 10.5, fontWeight: 700, color: TEAL }}>Live</span>
                  </div>
                </div>

                <form
                  style={{ display: 'flex', flexDirection: 'column', gap: 13 }}
                  onSubmit={submitHeroQuote}
                >
                  {[
                    { key: 'pickup' as const, label: 'Pickup City', placeholder: 'e.g. Vasai, MH' },
                    { key: 'drop' as const, label: 'Drop City', placeholder: 'e.g. Delhi, NCR' },
                  ].map((f) => (
                    <div key={f.label}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 10,
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: MUTED,
                          marginBottom: 6,
                        }}
                      >
                        {f.label}
                      </label>
                      <div style={{ position: 'relative' }}>
                        <MapPin
                          size={13}
                          style={{
                            position: 'absolute',
                            left: 14,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'rgba(26,26,46,0.22)',
                            pointerEvents: 'none',
                          }}
                        />
                        <input
                          type="text"
                          placeholder={f.placeholder}
                          className="glass-input"
                          style={{ paddingLeft: 38 }}
                          value={heroForm[f.key]}
                          onChange={(e) => setHeroForm((s) => ({ ...s, [f.key]: e.target.value }))}
                        />
                      </div>
                    </div>
                  ))}

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: MUTED,
                        marginBottom: 6,
                      }}
                    >
                      Load Type
                    </label>
                    <Select
                      value={heroForm.loadType}
                      onValueChange={(value) => setHeroForm((s) => ({ ...s, loadType: value }))}
                    >
                      <SelectTrigger
                        className="glass-select"
                        style={{ height: 46, cursor: 'pointer' }}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Full Truckload (FTL)">Full Truckload (FTL)</SelectItem>
                        <SelectItem value="Part Truckload (PTL)">Part Truckload (PTL)</SelectItem>
                        <SelectItem value="Cold Chain">Cold Chain</SelectItem>
                        <SelectItem value="Express Delivery">Express Delivery</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      marginTop: 6,
                      padding: '14px 24px',
                      fontSize: 14.5,
                      width: '100%',
                      justifyContent: 'center',
                    }}
                  >
                    Get Quote on WhatsApp <ArrowRight size={15} />
                  </button>
                </form>

                <div
                  style={{
                    marginTop: 16,
                    paddingTop: 14,
                    borderTop: '1px solid rgba(0,0,0,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                  }}
                >
                  <div
                    style={{ width: 5, height: 5, borderRadius: '50%', background: '#16A34A' }}
                  />
                  <span style={{ fontSize: 11.5, color: MUTED }}>
                    Coordinator replies on <strong style={{ color: NAVY }}>WhatsApp</strong> · No
                    commitment
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            position: 'absolute',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            zIndex: 2,
            cursor: 'pointer',
          }}
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: MUTED,
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            style={{
              width: 20,
              height: 32,
              border: `1.5px solid rgba(26,26,46,0.18)`,
              borderRadius: 10,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: 4,
            }}
          >
            <div
              style={{ width: 4, height: 8, borderRadius: 2, background: 'rgba(26,26,46,0.25)' }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ── PARTNER LOGO BAR ──────────────────────────────────────── */}
      <section
        style={{
          borderTop: '1px solid rgba(0,0,0,0.06)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          background: '#fff',
          padding: '26px 0',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 10,
          borderRadius: 2,
        }}
      >
        <div
          style={{
            marginBottom: 14,
            textAlign: 'center',
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'rgba(26,26,46,0.55)',
          }}
        >
          Sectors we serve
        </div>
        <div
          style={{
            overflow: 'hidden',
            maskImage: 'linear-gradient(90deg, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div
            className="ticker-track"
            style={{
              display: 'flex',
              gap: 60,
              whiteSpace: 'nowrap',
              width: 'fit-content',
              alignItems: 'center',
            }}
          >
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div
                key={`ticker-${i}`}
                style={{ display: 'flex', alignItems: 'center', gap: 9, flexShrink: 0 }}
              >
                <div
                  style={{ width: 18, height: 18, borderRadius: 4, background: 'rgba(0,0,0,0.18)' }}
                />
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: 'rgba(26,26,46,0.55)',
                    textTransform: 'uppercase',
                  }}
                >
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section
        style={{
          padding: '72px 48px',
          maxWidth: 1280,
          margin: '0 auto',
          width: '100%',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div
          className="home-stats-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}
        >
          {[
            { value: 250, suffix: '+', label: 'Cities Delivered To' },
            { value: 4, suffix: '', label: 'Loading Hubs' },
            { value: 100, suffix: '%', label: 'Shipments Tracked' },
            { value: 2, suffix: '', label: 'Coordinator per Shipment' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              style={{
                padding: '0 36px',
                borderRight: i < 3 ? '1px solid rgba(0,0,0,0.07)' : 'none',
              }}
            >
              <Stat {...s} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section
        style={{
          background: '#fff',
          borderTop: '1px solid rgba(0,0,0,0.06)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
          padding: '80px 48px',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: 52 }}
          >
            <span className="chip" style={{ marginBottom: 14, display: 'inline-flex' }}>
              HOW IT WORKS
            </span>
            <h2
              style={{
                fontSize: 'clamp(28px,3vw,44px)',
                fontWeight: 800,
                letterSpacing: '-1.5px',
                color: NAVY,
                marginTop: 12,
                maxWidth: 520,
              }}
            >
              From load list to
              <br />
              proof of delivery.
            </h2>
          </motion.div>

          <div
            className="home-process-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 1,
              background: 'rgba(0,0,0,0.07)',
              border: '1px solid rgba(0,0,0,0.07)',
              borderRadius: 16,
              overflow: 'hidden',
            }}
          >
            {[
              {
                icon: Package,
                step: '01',
                title: 'Book',
                desc: 'Enter pickup, drop, load type and weight. Get market pricing instantly — no calls, no back-and-forth.',
              },
              {
                icon: Zap,
                step: '02',
                title: 'Match',
                desc: 'Our engine pairs you with the nearest verified carrier. Typical match time under four hours.',
              },
              {
                icon: MapPin,
                step: '03',
                title: 'Move',
                desc: 'Live GPS, temperature, and door sensors stream into your dashboard end-to-end.',
              },
              {
                icon: FileCheck,
                step: '04',
                title: 'Prove',
                desc: 'Digital POD, e-invoice, and analytics land in your inbox before the truck heads back.',
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div style={{ background: '#fff', padding: '40px 36px', height: '100%' }}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      letterSpacing: '0.14em',
                      color: TEAL,
                      marginBottom: 20,
                      textTransform: 'uppercase',
                    }}
                  >
                    Step {s.step}
                  </div>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      border: '1px solid rgba(0,0,0,0.08)',
                      background: '#FAFAFB',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 20,
                    }}
                  >
                    <s.icon size={20} color={NAVY} strokeWidth={1.8} />
                  </div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      color: NAVY,
                      marginBottom: 10,
                      letterSpacing: '-0.3px',
                    }}
                  >
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.72, color: BODY }}>{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HERO IMAGE ROW ─────────────────────────────────────────── */}
      <section
        style={{
          padding: '80px 48px',
          maxWidth: 1280,
          margin: '0 auto',
          width: '100%',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 32,
          }}
        >
          <div>
            <span className="chip" style={{ marginBottom: 14, display: 'inline-flex' }}>
              OUR NETWORK
            </span>
            <h2
              style={{
                fontSize: 'clamp(26px,2.8vw,40px)',
                fontWeight: 800,
                letterSpacing: '-1px',
                color: NAVY,
                marginTop: 12,
              }}
            >
              Freight that moves
              <br />
              as fast as business.
            </h2>
          </div>
          <Link href="/services" style={{ textDecoration: 'none' }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: MUTED,
                borderBottom: '1px solid rgba(26,26,46,0.15)',
                paddingBottom: 1,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              All services <ArrowUpRight size={13} />
            </span>
          </Link>
        </motion.div>

        {/* Image + service cards grid */}
        <div
          className="home-network-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}
        >
          {/* Big image card — FTL */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ gridRow: 'span 2' }}
          >
            <Link
              href="/services#ftl"
              style={{ textDecoration: 'none', display: 'block', height: '100%' }}
            >
              <div
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  height: '100%',
                  minHeight: 420,
                  position: 'relative',
                  background: '#E8ECF4',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1000&q=80&auto=format&fit=crop"
                  alt="Freight truck on highway"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    transition: 'transform 0.5s ease',
                  }}
                  loading="lazy"
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(0deg, rgba(26,26,46,0.72) 0%, transparent 55%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    padding: '6px 12px',
                    background: 'rgba(255,255,255,0.95)',
                    color: NAVY,
                    borderRadius: 100,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  01 / 04
                </div>
                <div style={{ position: 'absolute', bottom: 24, left: 24, right: 24 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: TEAL,
                      marginBottom: 10,
                      display: 'block',
                    }}
                  >
                    Full Truckload
                  </span>
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#fff',
                      lineHeight: 1.18,
                      letterSpacing: '-0.5px',
                    }}
                  >
                    Dedicated trucks.
                    <br />
                    Direct routes. Pan-India.
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 14,
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.85)',
                    }}
                  >
                    Explore FTL <ArrowUpRight size={13} />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Top right image — Cold Chain */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Link href="/services#cold" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  height: 200,
                  position: 'relative',
                  background: '#E8F4EF',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80&auto=format&fit=crop"
                  alt="Cold chain logistics"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  loading="lazy"
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(0deg, rgba(26,26,46,0.65) 0%, transparent 60%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    padding: '4px 9px',
                    background: 'rgba(255,255,255,0.95)',
                    color: NAVY,
                    borderRadius: 100,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                  }}
                >
                  03
                </div>
                <div style={{ position: 'absolute', bottom: 16, left: 18, right: 18 }}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: TEAL,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    Cold Chain
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: '#fff',
                      letterSpacing: '-0.3px',
                    }}
                  >
                    −20 °C to +25 °C, monitored
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Top right card — Express */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <Link href="/services#express" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  background: NAVY,
                  borderRadius: 16,
                  height: 200,
                  padding: '22px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -60,
                    right: -60,
                    width: 200,
                    height: 200,
                    background:
                      'radial-gradient(circle, rgba(50,179,146,0.22) 0%, transparent 65%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: TEAL,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Express Relay · 04
                  </div>
                </div>
                <div style={{ position: 'relative' }}>
                  <div
                    style={{
                      fontSize: 34,
                      fontWeight: 900,
                      color: '#fff',
                      letterSpacing: '-1.4px',
                      lineHeight: 1,
                    }}
                  >
                    24<span style={{ color: TEAL }}>hr</span>
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: 'rgba(255,255,255,0.65)',
                      marginTop: 8,
                      lineHeight: 1.5,
                    }}
                  >
                    Guaranteed door-to-door with team-driver relay and SLA penalty protection.
                  </div>
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}
                >
                  <div className="pulse-dot" style={{ width: 6, height: 6 }} />
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)' }}>
                    Active on 12 corridors right now
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Bottom right image — PTL */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/services#ptl" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  borderRadius: 16,
                  overflow: 'hidden',
                  height: 200,
                  position: 'relative',
                  background: '#F4EEE8',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80&auto=format&fit=crop"
                  alt="Warehouse hub"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                  }}
                  loading="lazy"
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(0deg, rgba(26,26,46,0.65) 0%, transparent 60%)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    padding: '4px 9px',
                    background: 'rgba(255,255,255,0.95)',
                    color: NAVY,
                    borderRadius: 100,
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                  }}
                >
                  02
                </div>
                <div style={{ position: 'absolute', bottom: 16, left: 18, right: 18 }}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: TEAL,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}
                  >
                    Part Truckload
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: '#fff',
                      letterSpacing: '-0.3px',
                    }}
                  >
                    Share cost, not quality
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Bottom right card — Live Tracking */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
          >
            <div
              style={{
                background: '#F0FBF7',
                border: '1px solid rgba(50,179,146,0.2)',
                borderRadius: 16,
                height: 200,
                padding: '22px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: TEAL,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                Live Tracking
              </div>
              <div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: NAVY,
                    letterSpacing: '-1.4px',
                    lineHeight: 1,
                  }}
                >
                  Live<span style={{ color: TEAL }}>.</span>
                </div>
                <div style={{ fontSize: 13, color: BODY, marginTop: 8, lineHeight: 1.5 }}>
                  Sender and receiver both track every shipment by a private delivery code.
                </div>
              </div>
              <Link href="/track" style={{ textDecoration: 'none' }}>
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: TEAL,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  Track a shipment <ArrowUpRight size={12} />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── DARK CTA + ROTATING TESTIMONIAL ─────────────────────────── */}
      <TestimonialCTA />
    </div>
  );
}

/* ─── Value props carousel + CTA section ─────────────────────────── */
const QUOTES = [
  {
    body: 'One coordinator handles your shipment end-to-end — from pickup to delivery. Sender and receiver both get a delivery code and can track the truck the whole way.',
    tag: 'For shippers',
  },
  {
    body: 'Straightforward rates, a single point of contact, and the right truck at the right time. No middlemen, no surprises.',
    tag: 'How we quote',
  },
  {
    body: 'Steady loads through our carrier network, on-time payments, and coordination on call. Simple to work with.',
    tag: 'For carriers',
  },
];

function TestimonialCTA() {
  const [idx, setIdx] = useState(0);
  const total = QUOTES.length;

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 7000);
    return () => clearInterval(t);
  }, [total]);

  const q = QUOTES[idx];

  return (
    <section
      style={{
        background: 'linear-gradient(180deg, #F7F8FA 0%, #EEF2FF 100%)',
        padding: '72px 48px',
        position: 'relative',
        zIndex: 10,
        overflow: 'hidden',
        borderTop: '1px solid rgba(0,0,0,0.05)',
        borderBottom: '1px solid rgba(0,0,0,0.05)',
      }}
    >
      {/* Ambient blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-5%',
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, rgba(50,179,146,0.10) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-30%',
          right: '-10%',
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(41,72,140,0.10) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: 820,
          margin: '0 auto',
          position: 'relative',
          textAlign: 'center',
        }}
      >
        {/* Quote carousel */}
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              marginBottom: 26,
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: TEAL,
              }}
            >
              How we work
            </span>
            <span
              style={{
                fontSize: 11.5,
                color: MUTED,
                fontWeight: 600,
                letterSpacing: '0.06em',
              }}
            >
              {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                fontSize: 'clamp(20px,2.1vw,28px)',
                fontWeight: 600,
                lineHeight: 1.45,
                color: NAVY,
                marginBottom: 28,
                letterSpacing: '-0.5px',
                minHeight: 140,
              }}
            >
              &ldquo;{q.body}&rdquo;
            </motion.blockquote>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={'a' + idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              style={{ marginBottom: 30 }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: MUTED,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  fontWeight: 700,
                }}
              >
                {q.tag}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={() => setIdx((i) => (i - 1 + total) % total)}
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.09)',
                color: NAVY,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'inherit',
                transition: 'background 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F7F8FA';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.09)';
              }}
              aria-label="Previous quote"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % total)}
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                background: '#fff',
                border: '1px solid rgba(0,0,0,0.09)',
                color: NAVY,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'inherit',
                transition: 'background 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#F7F8FA';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#fff';
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.09)';
              }}
              aria-label="Next quote"
            >
              <ChevronRight size={16} />
            </button>

            {/* Dots */}
            <div style={{ display: 'flex', gap: 6, marginLeft: 8 }}>
              {QUOTES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  style={{
                    width: i === idx ? 22 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === idx ? TEAL : 'rgba(0,0,0,0.15)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'width 0.3s ease, background 0.3s ease',
                    padding: 0,
                  }}
                  aria-label={`Go to quote ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

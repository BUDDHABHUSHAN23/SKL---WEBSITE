import { usePageMeta } from '@/lib/usePageMeta';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Gauge,
  MapPin,
  Package,
  Radio,
  ShieldCheck,
  Sparkles,
  ThermometerSnowflake,
  Truck,
  Wrench,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';

/* ─── Design tokens ────────────────────────────────────────────── */
const NAVY = '#1A1A2E';
const NAVY2 = '#29488C';
const TEAL = '#32B392';
const BODY = '#4A5568';
const MUTED = 'rgba(26,26,46,0.55)';
const LOWEST = 'rgba(26,26,46,0.32)';

/* Height of sticky navbar + sub-nav — used to offset anchor scrolling */
const STICKY_OFFSET = 132;

/*
  Hero background video — served from /public
*/
const HERO_VIDEO = '/vid_4-1_wide_prerender_1.mp4';
const HERO_POSTER =
  'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&q=60&auto=format&fit=crop';

/* Unsplash imagery — freight, transport, warehouse, cold-chain, express */
const IMG = {
  ftl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1400&q=80&auto=format&fit=crop',
  ptl: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1400&q=80&auto=format&fit=crop',
  cold: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1400&q=80&auto=format&fit=crop',
  express:
    'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1400&q=80&auto=format&fit=crop',
  control:
    'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1600&q=80&auto=format&fit=crop',
};
const IMG_FALLBACK =
  'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1400&q=60&auto=format&fit=crop';

function handleImgError(e: React.SyntheticEvent<HTMLImageElement>) {
  const el = e.currentTarget;
  if (el.src !== IMG_FALLBACK) el.src = IMG_FALLBACK;
}

/* ─── Service data ─────────────────────────────────────────────── */
type Service = {
  id: string;
  no: string;
  title: string;
  eyebrow: string;
  desc: string;
  icon: typeof Truck;
  accent: string;
  image: string;
  bullets: { label: string; value: string }[];
  tags: string[];
  features: string[];
};

const SERVICES: Service[] = [
  {
    id: 'ftl',
    no: '01',
    eyebrow: 'Full Truck Load',
    title: 'Dedicated capacity, direct route.',
    desc: 'Exclusive-use vehicles moving your cargo point-to-point with the fastest transit times and single-driver accountability. Ideal for heavy, high-value, or time-sensitive freight.',
    icon: Truck,
    accent: NAVY2,
    image: IMG.ftl,
    bullets: [
      { label: 'Vehicles', value: '20ft Open · 24ft Trailer · 32ft Container' },
      { label: 'Loading', value: 'Vasai · Bhiwandi · Nashik · Bhiwadi' },
      { label: 'Coverage', value: 'Across India — 250+ delivery cities' },
    ],
    tags: ['Dedicated Truck', 'Direct Route', 'Any Load Size'],
    features: ['Exclusive vehicle', 'Fastest transit', 'Single driver accountability'],
  },
  {
    id: 'ptl',
    no: '02',
    eyebrow: 'Part Truck Load',
    title: 'Pay for the space you use.',
    desc: 'Consolidated shipments where you share the truck with other loads on the same route. The most efficient way to move mid-sized cargo without booking an entire vehicle.',
    icon: Package,
    accent: TEAL,
    image: IMG.ptl,
    bullets: [
      { label: 'Vehicles', value: 'Shared 32ft MXL and similar' },
      { label: 'Best for', value: 'Loads under a full truck' },
      { label: 'Pricing', value: 'Per-kg / per-CFT' },
    ],
    tags: ['Cost Efficient', 'Shared Space'],
    features: ['Pay per kg/CFT', 'Consolidated shipping', 'Economical for mid-size loads'],
  },
  {
    id: 'cold',
    no: '03',
    eyebrow: 'Cold Chain',
    title: 'Temperature-controlled trucks, on request.',
    desc: 'For pharma, dairy, produce and food loads that need refrigerated transport. We arrange refer trucks in the required temperature range from our carrier network.',
    icon: ThermometerSnowflake,
    accent: '#2563EB',
    image: IMG.cold,
    bullets: [
      { label: 'Range', value: 'Chilled to frozen — as per your cargo' },
      { label: 'Vehicles', value: '14ft to 32ft reefer' },
      { label: 'Best for', value: 'Perishables and pharma' },
    ],
    tags: ['Temperature Controlled', 'Reefer Trucks'],
    features: ['Precise temperature control', 'Pharma-grade', 'Real-time monitoring'],
  },
  {
    id: 'express',
    no: '04',
    eyebrow: 'Priority Loads',
    title: 'Time-sensitive shipments, prioritised.',
    desc: "When the shipment can't wait for the usual matching window, we source a truck on priority from drivers already familiar with your route.",
    icon: Clock,
    accent: '#D97706',
    image: IMG.express,
    bullets: [
      { label: 'Best for', value: 'Same-week critical loads' },
      { label: 'Sourcing', value: 'Preferred drivers on the route' },
      { label: 'Booking', value: 'Call the coordinator directly' },
    ],
    tags: ['Time-Sensitive', 'Priority Sourcing'],
    features: ['Same-week delivery', 'Preferred drivers', 'Direct coordinator access'],
  },
];

const PROCESS = [
  {
    no: '01',
    title: 'Book',
    desc: 'Share your load on WhatsApp or the quote form. We come back with a truck and a rate, usually the same day.',
    icon: MapPin,
  },
  {
    no: '02',
    title: 'Match',
    desc: 'Our coordinator picks the right truck from our carrier network — usually the same day, based on lane, capacity, and load type.',
    icon: Gauge,
  },
  {
    no: '03',
    title: 'Move',
    desc: 'Live GPS, temp, and door sensors stream into your dashboard end-to-end.',
    icon: Radio,
  },
  {
    no: '04',
    title: 'Prove',
    desc: 'Digital POD, e-invoice and analytics land in your inbox before the truck heads back.',
    icon: ShieldCheck,
  },
];

const CAPABILITIES = [
  { label: 'Cities Delivered To', value: '250+', icon: MapPin },
  { label: 'Loading Hubs', value: '4', icon: Truck },
  { label: 'Shipments Tracked', value: '100%', icon: Radio },
  { label: 'Coordinator', value: 'Direct', icon: Wrench },
];

/* ─── HERO ─────────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(document.documentElement.clientWidth < 768);
    checkMobile();
    const onResize = () => checkMobile();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#08090F',
        color: 'white',
      }}
    >
      {/* Background video */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          y,
          willChange: 'transform',
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          poster={HERO_POSTER}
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
            opacity: 0.45,
          }}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </motion.div>

      {/* Gradient overlays */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,9,15,0.75) 0%, rgba(8,9,15,0.5) 50%, rgba(8,9,15,0.92) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 50%, rgba(50,179,146,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Subtle grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
          maskImage: 'linear-gradient(180deg, black 0%, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, black 0%, black 60%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div
        className="hero-content page-container"
        style={{
          position: 'relative',
          zIndex: 2,
          padding: isMobile ? '100px 24px 72px' : '120px 48px 100px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            border: '1px solid rgba(50,179,146,0.3)',
            background: 'rgba(50,179,146,0.08)',
            borderRadius: 100,
            marginBottom: 28,
            backdropFilter: 'blur(10px)',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: TEAL,
              boxShadow: `0 0 12px ${TEAL}`,
              animation: 'pulse-dot 2s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: TEAL,
              textTransform: 'uppercase',
            }}
          >
            What we move
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          style={{
            fontSize: isMobile ? 'clamp(2.2rem, 8vw, 3.5rem)' : 'clamp(2.5rem, 6vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: isMobile ? '-1px' : '-2px',
            maxWidth: '900px',
            marginBottom: '24px',
          }}
        >
          The right truck <span style={{ color: 'rgba(255,255,255,0.35)' }}>for the load.</span>
          <br />
          <span style={{ color: TEAL }}>Every time.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: isMobile ? '15px' : '18px',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.7)',
            maxWidth: 620,
            marginBottom: 39,
          }}
        >
          As a freight broker, we don't run our own trucks — we run relationships. Full truck load,
          part truck load, cold chain, or time-sensitive: we source the right vehicle from our
          carrier network and coordinate the shipment end-to-end.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          style={{
            display: 'flex',
            gap: isMobile ? 12 : 20,
            alignItems: 'center',
            flexWrap: 'wrap',
            flexDirection: isMobile ? 'column' : 'row',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          <Link href="/quote" style={{ textDecoration: 'none', width: isMobile ? '100%' : 'auto' }}>
            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: isMobile ? '16px 24px' : '15px 30px',
                width: isMobile ? '100%' : 'auto',
                background: `linear-gradient(135deg, ${TEAL}, #279E7F)`,
                border: 'none',
                borderRadius: 100,
                color: 'white',
                fontSize: isMobile ? '15px' : '15px',
                fontWeight: 700,
                fontFamily: 'inherit',
                cursor: 'pointer',
                letterSpacing: '-0.01em',
                boxShadow: '0 10px 30px rgba(50,179,146,0.35)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(50,179,146,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(50,179,146,0.35)';
              }}
            >
              Get an Instant Quote <ArrowRight size={16} />
            </button>
          </Link>

          <a
            href="#services-list"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: isMobile ? '14px 24px' : '14px 22px',
              width: isMobile ? '100%' : 'auto',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: 100,
              color: 'white',
              fontSize: isMobile ? '14px' : '14px',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'background 0.2s ease, border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.32)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)';
            }}
          >
            Explore capabilities <ChevronRight size={15} />
          </a>
        </motion.div>

        {/* Capability strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="capability-strip"
          style={{
            marginTop: isMobile ? 60 : 88,
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: isMobile ? 20 : 24,
            paddingTop: isMobile ? 24 : 32,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            maxWidth: 900,
          }}
        >
          {CAPABILITIES.map((c) => (
            <div key={c.label}>
              <div
                style={{
                  fontSize: isMobile ? 28 : 34,
                  fontWeight: 800,
                  letterSpacing: '-1.5px',
                  lineHeight: 1,
                  color: TEAL,
                }}
              >
                {c.value}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: isMobile ? 10 : 11,
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  color: 'rgba(255,255,255,0.5)',
                  textTransform: 'uppercase',
                }}
              >
                {c.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        style={{
          position: 'absolute',
          bottom: 28,
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.4)',
          textTransform: 'uppercase',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: 20 }}
        >
          ↓
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </section>
  );
}

/* ─── Alternating service block ────────────────────────────────── */
function ServiceBlock({ s, idx }: { s: Service; idx: number }) {
  const reverse = idx % 2 === 1;
  const Icon = s.icon;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(document.documentElement.clientWidth < 900);
    checkMobile();
    const onResize = () => checkMobile();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <motion.article
      id={s.id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="service-block"
      style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.05fr 1fr',
        gap: isMobile ? 32 : 72,
        alignItems: 'center',
        padding: isMobile ? '48px 0' : '80px 0',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        scrollMarginTop: STICKY_OFFSET,
      }}
    >
      {/* Image */}
      <motion.div
        className="service-image"
        style={{
          order: reverse ? 2 : 1,
          position: 'relative',
          borderRadius: 24,
          overflow: 'hidden',
          aspectRatio: isMobile ? '16 / 10' : '4 / 3',
          background: '#111',
          boxShadow: '0 24px 60px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.06)',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
      >
        <img
          src={s.image}
          alt={s.title}
          loading="lazy"
          onError={handleImgError}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 40%, rgba(8,9,15,0.75) 100%)',
            pointerEvents: 'none',
          }}
        />
        {/* Tag row */}
        <div
          style={{
            position: 'absolute',
            left: isMobile ? 12 : 20,
            bottom: isMobile ? 12 : 20,
            right: isMobile ? 12 : 20,
            display: 'flex',
            gap: 6,
            flexWrap: 'wrap',
          }}
        >
          {s.tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: isMobile ? 9 : 10.5,
                fontWeight: 700,
                letterSpacing: '0.08em',
                padding: isMobile ? '4px 10px' : '5px 11px',
                borderRadius: 100,
                background: 'rgba(255,255,255,0.92)',
                color: NAVY,
                textTransform: 'uppercase',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              }}
            >
              {t}
            </span>
          ))}
        </div>
        {/* Number badge */}
        <div
          style={{
            position: 'absolute',
            top: isMobile ? 12 : 20,
            left: isMobile ? 12 : 20,
            padding: isMobile ? '4px 12px' : '6px 14px',
            background: 'rgba(255,255,255,0.95)',
            color: NAVY,
            borderRadius: 100,
            fontSize: isMobile ? 10 : 12,
            fontWeight: 800,
            letterSpacing: '0.06em',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}
        >
          {s.no} / 04
        </div>
      </motion.div>

      {/* Text */}
      <div style={{ order: reverse ? 1 : 2 }}>
        <motion.div
          initial={{ opacity: 0, x: reverse ? 20 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: `${s.accent}12`,
              border: `1px solid ${s.accent}33`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon size={19} color={s.accent} />
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: s.accent,
              textTransform: 'uppercase',
            }}
          >
            {s.eyebrow}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            fontSize: isMobile ? 'clamp(22px, 5vw, 32px)' : 'clamp(24px, 3.4vw, 44px)',
            fontWeight: 900,
            letterSpacing: isMobile ? '-0.5px' : '-1.5px',
            lineHeight: 1.08,
            color: NAVY,
            marginBottom: 16,
          }}
        >
          {s.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontSize: isMobile ? '15px' : '16.5px',
            lineHeight: 1.75,
            color: BODY,
            marginBottom: 28,
            maxWidth: isMobile ? '100%' : 500,
          }}
        >
          {s.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            marginBottom: 30,
          }}
        >
          {s.bullets.map((b) => (
            <div
              key={b.label}
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '80px 1fr' : '120px 1fr',
                gap: isMobile ? 12 : 20,
                paddingBottom: 12,
                borderBottom: '1px solid rgba(0,0,0,0.05)',
              }}
            >
              <div
                style={{
                  fontSize: isMobile ? 10 : 11,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: LOWEST,
                  textTransform: 'uppercase',
                  paddingTop: 2,
                }}
              >
                {b.label}
              </div>
              <div style={{ fontSize: isMobile ? 14 : 15, fontWeight: 600, color: NAVY }}>
                {b.value}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link href="/quote" style={{ textDecoration: 'none' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: isMobile ? '14px' : '14.5px',
                fontWeight: 700,
                color: NAVY,
                borderBottom: `2px solid ${s.accent}`,
                paddingBottom: 3,
                cursor: 'pointer',
                transition: 'gap 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.gap = '12px')}
              onMouseLeave={(e) => (e.currentTarget.style.gap = '8px')}
            >
              Quote a {s.eyebrow.toLowerCase()} load <ArrowUpRight size={15} />
            </span>
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}

/* ─── Process ladder ───────────────────────────────────────────── */
function ProcessLadder() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(document.documentElement.clientWidth < 900);
    checkMobile();
    const onResize = () => checkMobile();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section
      className="page-container"
      style={{
        padding: isMobile ? '60px 24px' : '120px 48px',
        background: 'linear-gradient(180deg, #FAFAFB 0%, #fff 100%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="process-header"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1.4fr',
          gap: isMobile ? 24 : 80,
          alignItems: 'start',
          marginBottom: isMobile ? 40 : 64,
        }}
      >
        <div>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '5px 12px',
              border: '1px solid rgba(50,179,146,0.2)',
              background: 'rgba(50,179,146,0.08)',
              borderRadius: 100,
              marginBottom: 20,
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: TEAL,
              textTransform: 'uppercase',
            }}
          >
            <Sparkles size={12} color={TEAL} />
            How it works
          </span>
          <h2
            style={{
              fontSize: isMobile ? 'clamp(28px, 6vw, 38px)' : 'clamp(34px, 4vw, 56px)',
              fontWeight: 900,
              letterSpacing: isMobile ? '-1px' : '-2px',
              color: NAVY,
              lineHeight: 1.05,
            }}
          >
            From load list to{' '}
            <span style={{ color: NAVY2, position: 'relative' }}>
              proof of delivery.
              <span
                style={{
                  position: 'absolute',
                  bottom: -4,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: `linear-gradient(90deg, ${TEAL}, ${NAVY2})`,
                  borderRadius: 4,
                  opacity: 0.3,
                }}
              />
            </span>
          </h2>
        </div>
        <p
          style={{
            fontSize: isMobile ? '15px' : '17px',
            lineHeight: 1.75,
            color: BODY,
            paddingTop: isMobile ? 0 : 12,
          }}
        >
          One workflow across every service line. Book in seconds, watch every mile, and close the
          loop with digital paperwork before your truck heads back to the yard.
        </p>
      </motion.div>

      <div
        className="process-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
          gap: isMobile ? 16 : 24,
        }}
      >
        {PROCESS.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.no}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="process-card"
              style={{
                padding: isMobile ? '24px 20px' : '32px 28px',
                position: 'relative',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid rgba(0,0,0,0.05)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
              whileHover={{
                y: -4,
                boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                transition: { duration: 0.2 },
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    fontSize: isMobile ? 12 : 13,
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    color: LOWEST,
                  }}
                >
                  {p.no}
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 1,
                    background: 'linear-gradient(90deg, rgba(50,179,146,0.2), transparent)',
                  }}
                />
              </div>
              <div
                style={{
                  width: isMobile ? 40 : 44,
                  height: isMobile ? 40 : 44,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #F0FBF7, #E6F9F2)',
                  border: '1px solid rgba(50,179,146,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                }}
              >
                <Icon size={isMobile ? 18 : 20} color={TEAL} />
              </div>
              <div
                style={{
                  fontSize: isMobile ? 18 : 20,
                  fontWeight: 800,
                  letterSpacing: '-0.5px',
                  color: NAVY,
                  marginBottom: 8,
                }}
              >
                {p.title}
              </div>
              <div
                style={{
                  fontSize: isMobile ? 13.5 : 14,
                  lineHeight: 1.65,
                  color: BODY,
                }}
              >
                {p.desc}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ─── Mission Control CTA ──────────────────────────────────────── */
function ControlCTA() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(document.documentElement.clientWidth < 900);
    checkMobile();
    const onResize = () => checkMobile();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <section
      className="page-container"
      style={{
        padding: isMobile ? '0 24px 60px' : '0 48px 120px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="control-cta"
        style={{
          position: 'relative',
          borderRadius: 28,
          overflow: 'hidden',
          background: '#08090F',
          color: 'white',
          padding: isMobile ? '40px 24px' : '80px 64px',
          minHeight: isMobile ? 'auto' : 420,
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? 32 : 60,
          alignItems: 'center',
        }}
      >
        <img
          src={IMG.control}
          alt="Cargo control tower"
          loading="lazy"
          onError={handleImgError}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.25,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(8,9,15,0.95) 0%, rgba(8,9,15,0.7) 60%, rgba(8,9,15,0.5) 100%)',
          }}
        />

        {/* Left content */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '6px 14px',
              border: '1px solid rgba(50,179,146,0.3)',
              background: 'rgba(50,179,146,0.1)',
              borderRadius: 100,
              marginBottom: 24,
              backdropFilter: 'blur(10px)',
            }}
          >
            <Radio size={12} color={TEAL} />
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: TEAL,
                textTransform: 'uppercase',
              }}
            >
              Every shipment tracked
            </span>
          </div>

          <h2
            style={{
              fontSize: isMobile ? 'clamp(24px, 5vw, 32px)' : 'clamp(30px, 3.6vw, 46px)',
              fontWeight: 900,
              letterSpacing: isMobile ? '-0.5px' : '-1.8px',
              lineHeight: 1.06,
              marginBottom: 16,
            }}
          >
            One coordinator.
            <br />
            <span style={{ color: TEAL }}>Every checkpoint logged.</span>
          </h2>

          <p
            style={{
              fontSize: isMobile ? '14px' : '16px',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.7)',
              marginBottom: 28,
              maxWidth: isMobile ? '100%' : 480,
            }}
          >
            Every shipment we handle is recorded on a live tracking sheet — pickup, each transit
            stop, and unloading. Sender and receiver both get a delivery code and can check the
            status any time.
          </p>

          <div
            style={{
              display: 'flex',
              gap: isMobile ? 12 : 16,
              flexWrap: 'wrap',
              flexDirection: isMobile ? 'column' : 'row',
              width: isMobile ? '100%' : 'auto',
            }}
          >
            <Link
              href="/contact"
              style={{ textDecoration: 'none', width: isMobile ? '100%' : 'auto' }}
            >
              <button
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: isMobile ? '16px 24px' : '14px 28px',
                  width: isMobile ? '100%' : 'auto',
                  background: `linear-gradient(135deg, ${TEAL}, #279E7F)`,
                  border: 'none',
                  borderRadius: 100,
                  color: 'white',
                  fontSize: isMobile ? '15px' : '14.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  boxShadow: '0 10px 30px rgba(50,179,146,0.35)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 16px 40px rgba(50,179,146,0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(50,179,146,0.35)';
                }}
              >
                Talk to an expert <ArrowRight size={16} />
              </button>
            </Link>
            <Link
              href="/track"
              style={{ textDecoration: 'none', width: isMobile ? '100%' : 'auto' }}
            >
              <button
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  padding: isMobile ? '14px 24px' : '14px 24px',
                  width: isMobile ? '100%' : 'auto',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 100,
                  color: 'white',
                  fontSize: isMobile ? '14px' : '14.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'background 0.2s ease, border-color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                }}
              >
                See tracking demo
              </button>
            </Link>
          </div>
        </div>

        {/* Right — spec strip */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            gap: isMobile ? 12 : 16,
          }}
        >
          {[
            { icon: Radio, label: 'Live tracking', value: 'By delivery code, sender + receiver' },
            { icon: Wrench, label: 'Single coordinator', value: 'One person owns your shipment' },
            { icon: ShieldCheck, label: 'Cargo insurance', value: 'Coverage on every load' },
            { icon: Gauge, label: 'Loading hubs', value: 'Vasai · Bhiwandi · Nashik · Bhiwadi' },
          ].map(({ icon: Icon, label, value }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: isMobile ? 14 : 16,
                padding: isMobile ? '14px 16px' : '16px 20px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14,
                backdropFilter: 'blur(20px)',
                transition: 'background 0.2s ease, border-color 0.2s ease',
              }}
              whileHover={{
                background: 'rgba(255,255,255,0.08)',
                borderColor: 'rgba(255,255,255,0.15)',
              }}
            >
              <div
                style={{
                  width: isMobile ? 36 : 40,
                  height: isMobile ? 36 : 40,
                  borderRadius: 10,
                  background: 'rgba(50,179,146,0.12)',
                  border: '1px solid rgba(50,179,146,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={isMobile ? 16 : 18} color={TEAL} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: 'rgba(255,255,255,0.5)',
                    textTransform: 'uppercase',
                    marginBottom: 3,
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontSize: isMobile ? 13 : 14.5,
                    fontWeight: 600,
                    color: 'white',
                  }}
                >
                  {value}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ─── PAGE ─────────────────────────────────────────────────────── */
export default function Services() {
  usePageMeta(
    'Services',
    'Full-truckload, part-truckload, cold chain, and express freight across 250+ Indian cities — coordinated end-to-end from Shree Krishna Logistics loading hubs in Vasai, Bhiwandi, Nashik, JNPT, and Bhiwadi.',
  );

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(document.documentElement.clientWidth < 768);
    checkMobile();
    const onResize = () => checkMobile();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div style={{ width: '100%' }}>
      <Hero />

      {/* Sticky sub-nav */}
      <div
        id="services-list"
        style={{
          position: 'sticky',
          top: 72,
          zIndex: 20,
          background: 'rgba(250,250,251,0.92)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <div
          className="page-container sub-nav-scroll"
          style={{
            padding: isMobile ? '12px 20px' : '14px 48px',
            display: 'flex',
            gap: 6,
            alignItems: 'center',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          <span
            style={{
              fontSize: isMobile ? 10 : 11,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: LOWEST,
              textTransform: 'uppercase',
              marginRight: 8,
              whiteSpace: 'nowrap',
            }}
          >
            Service Lines
          </span>
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              style={{
                padding: isMobile ? '6px 12px' : '7px 14px',
                borderRadius: 100,
                border: '1px solid rgba(0,0,0,0.08)',
                background: 'white',
                fontSize: isMobile ? 11 : 12.5,
                fontWeight: 600,
                color: NAVY,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                transition: 'border-color 0.2s ease, background 0.2s ease, transform 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.2)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span style={{ color: LOWEST, fontWeight: 700, fontSize: isMobile ? 9 : 11 }}>
                {s.no}
              </span>
              {s.eyebrow}
            </a>
          ))}
        </div>
      </div>

      {/* Service list */}
      <section
        className="page-container page-container--no-pt"
        style={{
          padding: isMobile ? '20px 24px 0' : '40px 48px 0',
        }}
      >
        {SERVICES.map((s, i) => (
          <ServiceBlock key={s.id} s={s} idx={i} />
        ))}
      </section>

      <ProcessLadder />
      <ControlCTA />

      <style>{`
        @media (max-width: 900px) {
          .service-block { grid-template-columns: 1fr !important; gap: 32px !important; padding: 48px 0 !important; }
          .service-block > div { order: unset !important; }
          .process-header { grid-template-columns: 1fr !important; gap: 24px !important; }
          .process-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .control-cta { grid-template-columns: 1fr !important; padding: 40px 24px !important; }
          .capability-strip { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; }
        }
        @media (max-width: 560px) {
          .process-grid { grid-template-columns: 1fr !important; }
          .hero-content { padding: 100px 24px 72px !important; }
        }
        @media (max-width: 400px) {
          .service-block .service-image { aspect-ratio: 16 / 12 !important; }
        }
        /* Hide scrollbar for sub-nav */
        .sub-nav-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

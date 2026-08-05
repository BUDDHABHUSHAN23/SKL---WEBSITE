import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera, MapPin } from 'lucide-react';
import { usePageMeta } from '@/lib/usePageMeta';

const C = {
  text: '#0A0B14',
  mid: 'rgba(10,11,20,0.55)',
  low: 'rgba(10,11,20,0.38)',
  lowest: 'rgba(10,11,20,0.28)',
};

type Category = 'All' | 'Fleet' | 'Warehouse' | 'On the Road' | 'Team';

type Photo = {
  id: number;
  src: string;
  title: string;
  location: string;
  category: Exclude<Category, 'All'>;
  span?: 'tall' | 'wide' | 'normal';
};

const PHOTOS: Photo[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80&auto=format&fit=crop',
    title: 'Long-haul convoy',
    location: 'Mumbai – Delhi corridor',
    category: 'On the Road',
    span: 'wide',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=900&q=80&auto=format&fit=crop',
    title: '32-ft container loaded',
    location: 'Bhiwandi hub',
    category: 'Fleet',
    span: 'tall',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=900&q=80&auto=format&fit=crop',
    title: 'Warehouse operations',
    location: 'Navi Mumbai',
    category: 'Warehouse',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop',
    title: 'Fleet lineup at dawn',
    location: 'Vasai depot',
    category: 'Fleet',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=900&q=80&auto=format&fit=crop',
    title: 'Palletized despatch',
    location: 'CBD Belapur',
    category: 'Warehouse',
    span: 'tall',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242?w=900&q=80&auto=format&fit=crop',
    title: 'Driver briefing',
    location: 'Nashik yard',
    category: 'Team',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1200&q=80&auto=format&fit=crop',
    title: 'Highway movement',
    location: 'NH-48, Maharashtra',
    category: 'On the Road',
    span: 'wide',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80&auto=format&fit=crop',
    title: 'Coordination desk',
    location: 'Head office',
    category: 'Team',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1494412574745-e0f6d7a75f9f?w=900&q=80&auto=format&fit=crop',
    title: 'Loading bay',
    location: 'Bhiwadi cluster',
    category: 'Warehouse',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=900&q=80&auto=format&fit=crop',
    title: 'Cold chain trailer',
    location: 'Nashik',
    category: 'Fleet',
    span: 'tall',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=900&q=80&auto=format&fit=crop',
    title: 'Cross-country route',
    location: 'Rajasthan leg',
    category: 'On the Road',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1607113265710-92867c1d09a2?w=900&q=80&auto=format&fit=crop',
    title: 'Fleet check-up',
    location: 'Vasai workshop',
    category: 'Fleet',
  },
];

const CATEGORIES: Category[] = ['All', 'Fleet', 'Warehouse', 'On the Road', 'Team'];

export default function Gallery() {
  usePageMeta(
    'Gallery',
    'Photos from Shree Krishna Logistics — our fleet, warehouses, drivers, and shipments moving across India.',
  );

  const [active, setActive] = useState<Category>('All');
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === 'All' ? PHOTOS : PHOTOS.filter((p) => p.category === active)),
    [active],
  );

  const openIndex = openId == null ? -1 : filtered.findIndex((p) => p.id === openId);
  const openPhoto = openIndex >= 0 ? filtered[openIndex] : null;

  useEffect(() => {
    if (openPhoto == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenId(null);
      if (e.key === 'ArrowRight')
        setOpenId(filtered[(openIndex + 1) % filtered.length]?.id ?? null);
      if (e.key === 'ArrowLeft')
        setOpenId(
          filtered[(openIndex - 1 + filtered.length) % filtered.length]?.id ?? null,
        );
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [openPhoto, openIndex, filtered]);

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 40px 100px', width: '100%' }}>
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 44px' }}
      >
        <span className="chip" style={{ marginBottom: 16, display: 'inline-flex' }}>
          <Camera size={12} style={{ marginRight: 6 }} />
          GALLERY
        </span>
        <h1
          style={{
            fontSize: 'clamp(32px,4.2vw,58px)',
            fontWeight: 900,
            letterSpacing: '-2px',
            lineHeight: 1.08,
            color: C.text,
            marginTop: 14,
            marginBottom: 18,
          }}
        >
          Moments from the{' '}
          <span className="text-gradient-blue">road & the yard.</span>
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: C.mid }}>
          A look at our fleet, warehouses, drivers, and the shipments we move across India every
          day.
        </p>
      </motion.div>

      {/* Filter pills */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 8,
          marginBottom: 40,
        }}
      >
        {CATEGORIES.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                position: 'relative',
                padding: '9px 18px',
                fontSize: 13.5,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? '#fff' : 'rgba(26,26,46,0.6)',
                background: isActive ? '#1A1A2E' : 'rgba(26,26,46,0.04)',
                border: `1px solid ${isActive ? '#1A1A2E' : 'rgba(26,26,46,0.06)'}`,
                borderRadius: 100,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(26,26,46,0.08)';
                  e.currentTarget.style.color = '#1A1A2E';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(26,26,46,0.04)';
                  e.currentTarget.style.color = 'rgba(26,26,46,0.6)';
                }
              }}
            >
              {cat}
            </button>
          );
        })}
      </motion.div>

      {/* Masonry grid */}
      <motion.div
        layout
        className="gallery-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gridAutoRows: 220,
          gap: 16,
        }}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => {
            const rowSpan = p.span === 'tall' ? 'span 2' : 'span 1';
            const colSpan = p.span === 'wide' ? 'span 2' : 'span 1';
            return (
              <motion.button
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.32, delay: i * 0.03 }}
                onClick={() => setOpenId(p.id)}
                aria-label={`Open photo: ${p.title}`}
                style={{
                  position: 'relative',
                  gridRow: rowSpan,
                  gridColumn: colSpan,
                  border: 'none',
                  padding: 0,
                  borderRadius: 18,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: '#0A0B14',
                  boxShadow: '0 6px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)',
                  transition: 'transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow =
                    '0 18px 44px rgba(0,0,0,0.14), 0 6px 12px rgba(0,0,0,0.06)';
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement | null;
                  if (img) img.style.transform = 'scale(1.06)';
                  const cap = e.currentTarget.querySelector(
                    '.gallery-caption',
                  ) as HTMLElement | null;
                  if (cap) cap.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow =
                    '0 6px 24px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)';
                  const img = e.currentTarget.querySelector('img') as HTMLImageElement | null;
                  if (img) img.style.transform = 'scale(1)';
                  const cap = e.currentTarget.querySelector(
                    '.gallery-caption',
                  ) as HTMLElement | null;
                  if (cap) cap.style.opacity = '0';
                }}
              >
                <img
                  src={p.src}
                  alt={p.title}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.55s cubic-bezier(0.25,0.46,0.45,0.94)',
                  }}
                />
                {/* Category tag */}
                <div
                  style={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    padding: '5px 10px',
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#fff',
                    background: 'rgba(10,11,20,0.55)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    borderRadius: 100,
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                >
                  {p.category}
                </div>
                {/* Caption overlay */}
                <div
                  className="gallery-caption"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '18px 20px 16px',
                    background:
                      'linear-gradient(to top, rgba(10,11,20,0.75) 0%, rgba(10,11,20,0.15) 55%, transparent 100%)',
                    opacity: 0,
                    transition: 'opacity 0.25s ease',
                    textAlign: 'left',
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: '#fff',
                      marginBottom: 4,
                      letterSpacing: '-0.2px',
                    }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      fontSize: 12,
                      color: 'rgba(255,255,255,0.75)',
                    }}
                  >
                    <MapPin size={11} />
                    {p.location}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Empty state (shouldn't normally hit, but here for safety) */}
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: C.low }}>
          No photos in this category yet.
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {openPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenId(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 200,
              background: 'rgba(10,11,20,0.85)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px 24px',
            }}
          >
            {/* Close */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenId(null);
              }}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 42,
                height: 42,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={20} />
            </button>

            {/* Prev */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenId(
                  filtered[(openIndex - 1 + filtered.length) % filtered.length]?.id ?? null,
                );
              }}
              aria-label="Previous"
              className="lightbox-nav"
              style={{
                position: 'absolute',
                left: 24,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronLeft size={22} />
            </button>

            {/* Next */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpenId(filtered[(openIndex + 1) % filtered.length]?.id ?? null);
              }}
              aria-label="Next"
              className="lightbox-nav"
              style={{
                position: 'absolute',
                right: 24,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 48,
                height: 48,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.15)',
                background: 'rgba(255,255,255,0.08)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <ChevronRight size={22} />
            </button>

            {/* Image + meta */}
            <motion.div
              key={openPhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: 1100,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <img
                src={openPhoto.src}
                alt={openPhoto.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '78vh',
                  objectFit: 'contain',
                  borderRadius: 14,
                  boxShadow: '0 30px 80px rgba(0,0,0,0.4)',
                }}
              />
              <div style={{ textAlign: 'center', color: '#fff' }}>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>
                  {openPhoto.title}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 13,
                    color: 'rgba(255,255,255,0.65)',
                  }}
                >
                  <MapPin size={12} />
                  {openPhoto.location} · {openPhoto.category}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .gallery-grid { grid-template-columns: 1fr !important; grid-auto-rows: 240px !important; }
          .gallery-grid > button { grid-column: span 1 !important; grid-row: span 1 !important; }
          .lightbox-nav { width: 40px !important; height: 40px !important; }
        }
      `}</style>
    </div>
  );
}

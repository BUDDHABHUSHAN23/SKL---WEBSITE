import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Truck,
  Package,
  ThermometerSnowflake,
  Clock,
  Radio,
  ShieldCheck,
  Gauge,
  MapPin,
  Wrench,
  ChevronRight,
} from "lucide-react";

/* ─── Design tokens ────────────────────────────────────────────── */
const NAVY = "#1A1A2E";
const NAVY2 = "#29488C";
const TEAL = "#32B392";
const BODY = "#4A5568";
const MUTED = "rgba(26,26,46,0.55)";
const LOWEST = "rgba(26,26,46,0.32)";

/* Truck / highway ambient for the hero */
const HERO_VIDEO =
  "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-highway-in-the-desert-4413-large.mp4";

/* Unsplash imagery — freight, transport, warehouse, cold-chain, express */
const IMG = {
  ftl: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1400&q=80&auto=format&fit=crop",
  ptl: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1400&q=80&auto=format&fit=crop",
  cold: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1400&q=80&auto=format&fit=crop",
  express: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1400&q=80&auto=format&fit=crop",
  control: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=1600&q=80&auto=format&fit=crop",
};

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
};

const SERVICES: Service[] = [
  {
    id: "ftl",
    no: "01",
    eyebrow: "Full Truckload",
    title: "Dedicated capacity, direct route.",
    desc:
      "Exclusive-use vehicles moving your cargo point-to-point with the fastest transit times and single-driver accountability. Ideal for heavy, high-value, or time-sensitive freight.",
    icon: Truck,
    accent: NAVY2,
    image: IMG.ftl,
    bullets: [
      { label: "Vehicles", value: "20ft Open · 24ft Trailer · 32ft Container" },
      { label: "Coverage", value: "Pan-India · 800+ cities" },
      { label: "Transit", value: "24hr average TAT on trunk routes" },
    ],
    tags: ["Dedicated Truck", "Direct Route", "24hr TAT"],
  },
  {
    id: "ptl",
    no: "02",
    eyebrow: "Part Truckload",
    title: "Pay for the space you use.",
    desc:
      "Consolidated shipments moved through our hub network with fixed departure schedules and per-kg / per-CFT pricing. The most efficient way to move mid-sized loads.",
    icon: Package,
    accent: TEAL,
    image: IMG.ptl,
    bullets: [
      { label: "Vehicles", value: "Hub-to-hub via 32ft MXL" },
      { label: "Coverage", value: "Metro corridors + Tier-2 links" },
      { label: "Pricing", value: "Fixed rate-card, no surge" },
    ],
    tags: ["Cost Efficient", "Shared Space", "Hub Network"],
  },
  {
    id: "cold",
    no: "03",
    eyebrow: "Cold Chain",
    title: "Temperature-controlled, end to end.",
    desc:
      "Refrigerated fleet from −20 °C to +25 °C with continuous telemetry and breach alerts. Purpose-built for pharma, dairy, produce, and quick-commerce food.",
    icon: ThermometerSnowflake,
    accent: "#2563EB",
    image: IMG.cold,
    bullets: [
      { label: "Range", value: "−20 °C to +25 °C · 14ft to 32ft" },
      { label: "Compliance", value: "FSSAI · GDP · WHO-PQ ready" },
      { label: "Telemetry", value: "Live temp + door sensors" },
    ],
    tags: ["Temp Monitoring", "Pharma Grade", "FSSAI Compliant"],
  },
  {
    id: "express",
    no: "04",
    eyebrow: "Express Delivery",
    title: "Team drivers. Non-stop transit.",
    desc:
      "Two drivers per vehicle for uninterrupted running on time-critical loads. Guaranteed windows backed by a penalty-linked SLA and live geofence updates.",
    icon: Clock,
    accent: "#D97706",
    image: IMG.express,
    bullets: [
      { label: "Vehicles", value: "Air-suspension trucks · e-com vans" },
      { label: "Windows", value: "6h / 12h / 24h guaranteed" },
      { label: "SLA", value: "Penalty-backed with credits" },
    ],
    tags: ["24hr Delivery", "Team Drivers", "SLA Backed"],
  },
];

const PROCESS = [
  { no: "01", title: "Book", desc: "Instant quote in 30 seconds, or share a load list — we onboard bulk lanes overnight.", icon: MapPin },
  { no: "02", title: "Match", desc: "Our engine picks a verified carrier in under 4 hours based on lane, capacity and rating.", icon: Gauge },
  { no: "03", title: "Move", desc: "Live GPS, temp, and door sensors stream into your dashboard end-to-end.", icon: Radio },
  { no: "04", title: "Prove", desc: "Digital POD, e-invoice and analytics land in your inbox before the truck heads back.", icon: ShieldCheck },
];

const CAPABILITIES = [
  { label: "Verified Carriers", value: "50k+" },
  { label: "Cities Served", value: "800+" },
  { label: "On-time Rate", value: "98.4%" },
  { label: "Avg Cost Saving", value: "30%" },
];

/* ─── HERO ─────────────────────────────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 140]);

  return (
    <section
      ref={ref}
      style={{
        position: "relative",
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "#08090F",
        color: "white",
      }}
    >
      {/* Background video */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y,
          willChange: "transform",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&q=60"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "115%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.55,
          }}
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      </motion.div>

      {/* Gradient wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(8,9,15,0.72) 0%, rgba(8,9,15,0.55) 45%, rgba(8,9,15,0.92) 100%)",
        }}
      />

      {/* Subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "linear-gradient(180deg, black 0%, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(180deg, black 0%, black 60%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1280,
          margin: "0 auto",
          padding: "120px 48px 100px",
          width: "100%",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "5px 12px",
            border: "1px solid rgba(50,179,146,0.4)",
            background: "rgba(50,179,146,0.1)",
            borderRadius: 100,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: TEAL,
              boxShadow: `0 0 10px ${TEAL}`,
            }}
          />
          <span
            style={{
              fontSize: 10.5,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TEAL,
              textTransform: "uppercase",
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
            fontSize: "clamp(48px, 7vw, 104px)",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-3.5px",
            maxWidth: 1000,
            marginBottom: 28,
          }}
        >
          Move anything.{" "}
          <span style={{ color: "rgba(255,255,255,0.4)" }}>Anywhere.</span>
          <br />
          <span style={{ color: TEAL }}>On time.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: 18,
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.72)",
            maxWidth: 620,
            marginBottom: 44,
          }}
        >
          Four purpose-built service lines and one control tower — engineered
          for shippers who cannot afford a late truck. From a single pallet to
          an entire fleet, we plan, price, and prove every mile.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}
        >
          <Link href="/quote" style={{ textDecoration: "none" }}>
            <button
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "15px 30px",
                background: TEAL,
                border: "none",
                borderRadius: 100,
                color: "white",
                fontSize: 15,
                fontWeight: 700,
                fontFamily: "inherit",
                cursor: "pointer",
                letterSpacing: "-0.01em",
                boxShadow: "0 10px 30px rgba(50,179,146,0.35)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(50,179,146,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(50,179,146,0.35)";
              }}
            >
              Get an Instant Quote <ArrowRight size={16} />
            </button>
          </Link>

          <a
            href="#services-list"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 22px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: 100,
              color: "white",
              fontSize: 14,
              fontWeight: 600,
              textDecoration: "none",
              transition: "background 0.2s ease, border-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.32)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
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
          style={{
            marginTop: 88,
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
            paddingTop: 32,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            maxWidth: 900,
          }}
        >
          {CAPABILITIES.map((c) => (
            <div key={c.label}>
              <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-1.5px", lineHeight: 1 }}>
                {c.value}
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  color: "rgba(255,255,255,0.55)",
                  textTransform: "uppercase",
                }}
              >
                {c.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: "0.2em",
          color: "rgba(255,255,255,0.5)",
          textTransform: "uppercase",
          zIndex: 2,
        }}
      >
        Scroll ↓
      </div>
    </section>
  );
}

/* ─── Alternating service block ────────────────────────────────── */
function ServiceBlock({ s, idx }: { s: Service; idx: number }) {
  const reverse = idx % 2 === 1;
  const Icon = s.icon;

  return (
    <motion.article
      id={s.id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: "grid",
        gridTemplateColumns: "1.05fr 1fr",
        gap: 72,
        alignItems: "center",
        padding: "80px 0",
        borderTop: "1px solid rgba(0,0,0,0.06)",
      }}
    >
      {/* Image */}
      <div
        style={{
          order: reverse ? 2 : 1,
          position: "relative",
          borderRadius: 24,
          overflow: "hidden",
          aspectRatio: "4 / 3",
          background: "#111",
          boxShadow: "0 24px 60px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.06)",
        }}
      >
        <img
          src={s.image}
          alt={s.title}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.6s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, transparent 40%, rgba(8,9,15,0.72) 100%)",
            pointerEvents: "none",
          }}
        />
        {/* Tag row */}
        <div
          style={{
            position: "absolute",
            left: 20,
            bottom: 20,
            right: 20,
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          {s.tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: "0.08em",
                padding: "5px 11px",
                borderRadius: 100,
                background: "rgba(255,255,255,0.92)",
                color: NAVY,
                textTransform: "uppercase",
                backdropFilter: "blur(10px)",
              }}
            >
              {t}
            </span>
          ))}
        </div>
        {/* Number badge */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            padding: "6px 14px",
            background: "rgba(255,255,255,0.95)",
            color: NAVY,
            borderRadius: 100,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.06em",
            backdropFilter: "blur(10px)",
          }}
        >
          {s.no} / 04
        </div>
      </div>

      {/* Text */}
      <div style={{ order: reverse ? 1 : 2 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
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
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Icon size={19} color={s.accent} />
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: s.accent,
              textTransform: "uppercase",
            }}
          >
            {s.eyebrow}
          </span>
        </div>

        <h2
          style={{
            fontSize: "clamp(28px, 3.4vw, 44px)",
            fontWeight: 900,
            letterSpacing: "-1.5px",
            lineHeight: 1.08,
            color: NAVY,
            marginBottom: 20,
          }}
        >
          {s.title}
        </h2>

        <p
          style={{
            fontSize: 16.5,
            lineHeight: 1.75,
            color: BODY,
            marginBottom: 32,
            maxWidth: 500,
          }}
        >
          {s.desc}
        </p>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            marginBottom: 34,
          }}
        >
          {s.bullets.map((b) => (
            <div
              key={b.label}
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: 20,
                paddingBottom: 14,
                borderBottom: "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: LOWEST,
                  textTransform: "uppercase",
                  paddingTop: 2,
                }}
              >
                {b.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: NAVY }}>
                {b.value}
              </div>
            </div>
          ))}
        </div>

        <Link href="/quote" style={{ textDecoration: "none" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14.5,
              fontWeight: 700,
              color: NAVY,
              borderBottom: `2px solid ${s.accent}`,
              paddingBottom: 3,
              cursor: "pointer",
              transition: "gap 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.gap = "12px")}
            onMouseLeave={(e) => (e.currentTarget.style.gap = "8px")}
          >
            Quote a {s.eyebrow.toLowerCase()} load <ArrowUpRight size={15} />
          </span>
        </Link>
      </div>
    </motion.article>
  );
}

/* ─── Process ladder ───────────────────────────────────────────── */
function ProcessLadder() {
  return (
    <section
      style={{
        padding: "120px 48px",
        maxWidth: 1280,
        margin: "0 auto",
        width: "100%",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "start", marginBottom: 64 }}>
        <div>
          <span className="chip" style={{ display: "inline-flex", marginBottom: 20 }}>
            How it works
          </span>
          <h2
            style={{
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 900,
              letterSpacing: "-2px",
              color: NAVY,
              lineHeight: 1.05,
            }}
          >
            From load list to <span style={{ color: NAVY2 }}>proof of delivery.</span>
          </h2>
        </div>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.75,
            color: BODY,
            paddingTop: 12,
          }}
        >
          One workflow across every service line. Book in seconds, watch every mile,
          and close the loop with digital paperwork before your truck heads back to
          the yard.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {PROCESS.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.no}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="liquid"
              style={{ padding: "32px 28px", position: "relative" }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: LOWEST,
                  marginBottom: 24,
                }}
              >
                {p.no}
              </div>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "#F0FBF7",
                  border: "1px solid rgba(50,179,146,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}
              >
                <Icon size={20} color={TEAL} />
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "-0.5px",
                  color: NAVY,
                  marginBottom: 10,
                }}
              >
                {p.title}
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.65, color: BODY }}>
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
  return (
    <section style={{ padding: "0 48px 120px", maxWidth: 1280, margin: "0 auto", width: "100%" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          position: "relative",
          borderRadius: 28,
          overflow: "hidden",
          background: "#08090F",
          color: "white",
          padding: "80px 64px",
          minHeight: 420,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "center",
        }}
      >
        <img
          src={IMG.control}
          alt="Cargo control tower"
          loading="lazy"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.35,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(8,9,15,0.94) 0%, rgba(8,9,15,0.7) 55%, rgba(8,9,15,0.4) 100%)",
          }}
        />

        <div style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "5px 12px",
              border: "1px solid rgba(50,179,146,0.4)",
              background: "rgba(50,179,146,0.1)",
              borderRadius: 100,
              marginBottom: 24,
            }}
          >
            <Radio size={12} color={TEAL} />
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: TEAL,
                textTransform: "uppercase",
              }}
            >
              24 / 7 Mission Control
            </span>
          </div>

          <h2
            style={{
              fontSize: "clamp(30px, 3.6vw, 46px)",
              fontWeight: 900,
              letterSpacing: "-1.8px",
              lineHeight: 1.06,
              marginBottom: 18,
            }}
          >
            One control tower.
            <br />
            <span style={{ color: TEAL }}>Every mile visible.</span>
          </h2>

          <p style={{ fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.72)", marginBottom: 32, maxWidth: 480 }}>
            Predictive routing steers trucks around weather and traffic before
            they happen. Our ops team is on call around the clock — you always
            know where your freight is, and what happens next.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href="/contact" style={{ textDecoration: "none" }}>
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 28px",
                  background: TEAL,
                  border: "none",
                  borderRadius: 100,
                  color: "white",
                  fontSize: 14.5,
                  fontWeight: 700,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  boxShadow: "0 10px 30px rgba(50,179,146,0.35)",
                }}
              >
                Talk to an expert <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/track" style={{ textDecoration: "none" }}>
              <button
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 24px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: 100,
                  color: "white",
                  fontSize: 14.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                See tracking demo
              </button>
            </Link>
          </div>
        </div>

        {/* Right — spec strip */}
        <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { icon: Radio, label: "Live GPS + Temp", value: "Sub-2-min ping cadence" },
            { icon: Wrench, label: "Ops Response", value: "Under 6 min average" },
            { icon: ShieldCheck, label: "Insurance", value: "Fully covered, all loads" },
            { icon: Gauge, label: "Route Optimization", value: "AI-assisted, retrained daily" },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 20px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 14,
                backdropFilter: "blur(20px)",
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "rgba(50,179,146,0.14)",
                  border: "1px solid rgba(50,179,146,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon size={18} color={TEAL} />
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: "rgba(255,255,255,0.55)",
                    textTransform: "uppercase",
                    marginBottom: 3,
                  }}
                >
                  {label}
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: "white" }}>
                  {value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ─── PAGE ─────────────────────────────────────────────────────── */
export default function Services() {
  // Keep tab title synced
  useEffect(() => {
    const prev = document.title;
    document.title = "Services — Move anything. Anywhere. On time.";
    return () => {
      document.title = prev;
    };
  }, []);

  // Warm placeholder state for image errors
  const [imgReady] = useState(true);
  void imgReady;

  return (
    <div style={{ width: "100%" }}>
      <Hero />

      {/* Sticky sub-nav */}
      <div
        id="services-list"
        style={{
          position: "sticky",
          top: 72,
          zIndex: 20,
          background: "rgba(250,250,251,0.92)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "14px 48px",
            display: "flex",
            gap: 8,
            alignItems: "center",
            overflowX: "auto",
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: LOWEST,
              textTransform: "uppercase",
              marginRight: 12,
              whiteSpace: "nowrap",
            }}
          >
            Service Lines
          </span>
          {SERVICES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              style={{
                padding: "7px 14px",
                borderRadius: 100,
                border: "1px solid rgba(0,0,0,0.08)",
                background: "white",
                fontSize: 12.5,
                fontWeight: 600,
                color: NAVY,
                textDecoration: "none",
                whiteSpace: "nowrap",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                transition: "border-color 0.2s ease, background 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.2)";
                e.currentTarget.style.background = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
              }}
            >
              <span style={{ color: LOWEST, fontWeight: 700 }}>{s.no}</span>
              {s.eyebrow}
            </a>
          ))}
        </div>
      </div>

      {/* Service list */}
      <section
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "40px 48px 40px",
          width: "100%",
        }}
      >
        {SERVICES.map((s, i) => (
          <ServiceBlock key={s.id} s={s} idx={i} />
        ))}
      </section>

      <ProcessLadder />
      <ControlCTA />
    </div>
  );
}
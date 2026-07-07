import { Link } from "wouter";
import {
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const NAVY = "#1A1A2E";
const NAVY2 = "#29488C";
const TEAL = "#32B392";
const BODY = "#4A5568";
const MID = "rgba(26,26,46,0.62)";
const LOW = "rgba(26,26,46,0.42)";

const PLATFORM_LINKS: [string, string][] = [
  ["Services", "/services"],
  ["Track Shipment", "/track"],
  ["Get a Quote", "/quote"],
];

const COMPANY_LINKS: [string, string][] = [
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

const SERVICES_LINKS: [string, string][] = [
  ["Full Truckload", "/services#ftl"],
  ["Part Truckload", "/services#ptl"],
  ["Cold Chain", "/services#cold"],
  ["Express Delivery", "/services#express"],
];

// Social handles — add real URLs here when the client has accounts.
// Any entry with href "#" is hidden so we don't ship dead links.
const SOCIAL: { Icon: typeof Linkedin; label: string; href: string }[] = [
  // { Icon: Linkedin,  label: "LinkedIn",  href: "https://linkedin.com/company/..." },
  // { Icon: Instagram, label: "Instagram", href: "https://instagram.com/..." },
  // { Icon: Facebook,  label: "Facebook",  href: "https://facebook.com/..." },
];

const CERTIFICATIONS = [
  "Insured shipments",
  "Trusted carrier network",
];

/* ─── Top CTA strip ────────────────────────────────────────────── */
function CTAStrip() {
  return (
    <section
      style={{
        background: NAVY,
        position: "relative",
        overflow: "hidden",
        color: "white",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-40%",
          right: "-10%",
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(50,179,146,0.14) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-60%",
          left: "-5%",
          width: 480,
          height: 480,
          background: "radial-gradient(circle, rgba(41,72,140,0.30) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "56px 48px",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr",
          gap: 60,
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 12px",
              border: "1px solid rgba(50,179,146,0.4)",
              background: "rgba(50,179,146,0.1)",
              borderRadius: 100,
              marginBottom: 20,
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
              Ready when you are
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(26px, 2.8vw, 40px)",
              fontWeight: 900,
              letterSpacing: "-1.5px",
              lineHeight: 1.08,
              color: "white",
            }}
          >
            Move your next load with{" "}
            <span style={{ color: TEAL }}>Shree Krishna.</span>
          </h2>
          <p
            style={{
              marginTop: 14,
              fontSize: 15,
              lineHeight: 1.65,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 520,
            }}
          >
            Share your load details on WhatsApp. Our coordinator will come back
            with a truck and a rate — usually the same day.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 14,
            justifyContent: "flex-end",
            flexWrap: "wrap",
          }}
        >
          <Link href="/quote" style={{ textDecoration: "none" }}>
            <button
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "15px 30px",
                background: TEAL,
                border: "none",
                borderRadius: 100,
                color: "white",
                fontSize: 14.5,
                fontWeight: 700,
                fontFamily: "inherit",
                cursor: "pointer",
                boxShadow: "0 10px 30px rgba(50,179,146,0.4)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(50,179,146,0.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(50,179,146,0.4)";
              }}
            >
              Get a Quote <ArrowRight size={15} />
            </button>
          </Link>
          <Link href="/contact" style={{ textDecoration: "none" }}>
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
                fontSize: 14,
                fontWeight: 600,
                fontFamily: "inherit",
                cursor: "pointer",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
            >
              Talk to Sales
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Newsletter form ──────────────────────────────────────────── */
const WA_PHONE = "919819121717";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!email) return;
        const msg = `Hi, please keep me in the loop for freight enquiries. Email: ${email}`;
        window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        setSubscribed(true);
      }}
    >
      <label
        style={{
          display: "block",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: LOW,
          marginBottom: 10,
        }}
      >
        Stay in Touch
      </label>
      <p style={{ fontSize: 13, color: MID, lineHeight: 1.6, marginBottom: 14 }}>
        Leave your email — we&rsquo;ll reach out on WhatsApp when we can help with a load.
      </p>

      {subscribed ? (
        <div
          style={{
            padding: "12px 16px",
            background: "#F0FBF7",
            border: `1px solid rgba(50,179,146,0.3)`,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 13.5,
            fontWeight: 600,
            color: TEAL,
          }}
        >
          <ShieldCheck size={16} /> Thanks &mdash; we&rsquo;ll be in touch.
        </div>
      ) : (
        <div style={{ display: "flex", gap: 8 }}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            style={{
              flex: 1,
              padding: "12px 14px",
              background: "#F7F8FA",
              border: "1px solid rgba(0,0,0,0.1)",
              borderRadius: 10,
              fontSize: 13.5,
              color: NAVY,
              fontFamily: "inherit",
              outline: "none",
              minWidth: 0,
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = TEAL;
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(50,179,146,0.12)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
              e.currentTarget.style.background = "#F7F8FA";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 14px",
              background: NAVY,
              border: "none",
              borderRadius: 10,
              color: "white",
              fontSize: 13.5,
              fontWeight: 700,
              fontFamily: "inherit",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              transition: "background 0.2s ease, transform 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = NAVY2;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = NAVY;
              e.currentTarget.style.transform = "translateY(0)";
            }}
            aria-label="Subscribe to newsletter"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </form>
  );
}

/* ─── Link column ──────────────────────────────────────────────── */
function LinkColumn({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <h3
        style={{
          fontSize: 11,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          color: LOW,
          marginBottom: 20,
        }}
      >
        {title}
      </h3>
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
        {items.map(([label, to]) => {
          const isExternal = to === "#";
          return (
            <li key={label}>
              <Link
                href={to}
                style={{
                  fontSize: 13.5,
                  color: BODY,
                  textDecoration: "none",
                  fontWeight: 500,
                  transition: "color 0.2s ease",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = NAVY;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = BODY;
                }}
              >
                {label}
                {isExternal && <ArrowUpRight size={11} style={{ opacity: 0.5 }} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ─── Footer ───────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer style={{ position: "relative", zIndex: 10 }}>
      <CTAStrip />

      <div
        style={{
          background: "#fff",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          paddingTop: 72,
          paddingBottom: 28,
        }}
      >
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.6fr 1fr 1fr 1fr 1.3fr",
              gap: 48,
              marginBottom: 56,
            }}
          >
            {/* Brand + Address */}
            <div>
              <Link
                href="/"
                style={{ display: "inline-block", textDecoration: "none", marginBottom: 16 }}
              >
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: NAVY,
                    letterSpacing: "-0.6px",
                    lineHeight: 1.05,
                  }}
                >
                  Shree Krishna Logistics
                </div>
              </Link>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.72,
                  color: BODY,
                  maxWidth: 320,
                  marginBottom: 26,
                }}
              >
                A trusted freight broker out of Navi Mumbai — full-truckload
                deliveries across 40+ cities, coordinated from our loading hubs
                in Vasai, Bhiwandi, Nashik, and Bhiwadi.
              </p>

              {/* Address block */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  marginBottom: 24,
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: "#F0FBF7",
                      border: "1px solid rgba(50,179,146,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={14} color={TEAL} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: LOW,
                        textTransform: "uppercase",
                        marginBottom: 3,
                      }}
                    >
                      Corporate Office
                    </div>
                    <div style={{ fontSize: 13.5, color: BODY, lineHeight: 1.55 }}>
                      CBD Belapur<br />
                      Navi Mumbai, Maharashtra
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: "#F0FBF7",
                      border: "1px solid rgba(50,179,146,0.25)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={14} color={TEAL} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: LOW,
                        textTransform: "uppercase",
                        marginBottom: 3,
                      }}
                    >
                      Support Hours
                    </div>
                    <div style={{ fontSize: 13.5, color: BODY, lineHeight: 1.55 }}>
                      Mon &ndash; Sat &middot; 9 AM &ndash; 8 PM IST<br />
                      Emergency line: 24 &times; 7
                    </div>
                  </div>
                </div>
              </div>

              {/* Social — only rendered when there are real links to show */}
              {SOCIAL.length > 0 && (
              <div>
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: LOW,
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  Follow us
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  {SOCIAL.map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      title={label}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        border: "1px solid rgba(0,0,0,0.09)",
                        background: "#FAFAFA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        textDecoration: "none",
                        color: MID,
                        transition:
                          "border-color 0.2s ease, background 0.2s ease, color 0.2s ease, transform 0.2s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = TEAL;
                        e.currentTarget.style.background = "#F0FBF7";
                        e.currentTarget.style.color = TEAL;
                        e.currentTarget.style.transform = "translateY(-2px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(0,0,0,0.09)";
                        e.currentTarget.style.background = "#FAFAFA";
                        e.currentTarget.style.color = MID;
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
              )}
            </div>

            <LinkColumn title="Services" items={SERVICES_LINKS} />
            <LinkColumn title="Platform" items={PLATFORM_LINKS} />
            <LinkColumn title="Company" items={COMPANY_LINKS} />

            {/* Contact + Newsletter */}
            <div>
              <h3
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: LOW,
                  marginBottom: 20,
                }}
              >
                Get in Touch
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                <a
                  href="tel:+919819121717"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13.5,
                    color: BODY,
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = NAVY)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = BODY)}
                >
                  <Phone size={14} color={TEAL} />
                  +91 98191 21717
                </a>
                <a
                  href="tel:+919320121717"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13.5,
                    color: BODY,
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = NAVY)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = BODY)}
                >
                  <Phone size={14} color={TEAL} />
                  +91 93201 21717
                </a>
                <a
                  href="mailto:logistikssk@gmail.com"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 13.5,
                    color: BODY,
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "color 0.2s ease",
                    wordBreak: "break-all",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = NAVY)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = BODY)}
                >
                  <Mail size={14} color={TEAL} />
                  info@shreekrishnalogistics.in
                </a>
              </div>

              <Newsletter />
            </div>
          </div>

          {/* Certifications strip */}
          <div
            style={{
              padding: "22px 0",
              borderTop: "1px solid rgba(0,0,0,0.06)",
              borderBottom: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              alignItems: "center",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: LOW,
                textTransform: "uppercase",
                whiteSpace: "nowrap",
              }}
            >
              Certified &amp; Registered
            </span>
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              {CERTIFICATIONS.map((c) => (
                <span
                  key={c}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: BODY,
                    padding: "6px 12px",
                    background: "#FAFAFB",
                    border: "1px solid rgba(0,0,0,0.08)",
                    borderRadius: 100,
                    letterSpacing: "0.02em",
                  }}
                >
                  <ShieldCheck size={11} color={TEAL} />
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 22,
              flexWrap: "wrap",
              gap: 14,
            }}
          >
            <p style={{ fontSize: 12.5, color: LOW, fontWeight: 500 }}>
              &copy; 2026 Shree Krishna Logistics. All rights reserved.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                flexWrap: "wrap",
              }}
            >
              {([["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"]] as [string, string][]).map(([label, to]) => (
                <Link
                  key={label}
                  href={to}
                  style={{
                    fontSize: 12.5,
                    color: LOW,
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = NAVY)}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = LOW)}
                >
                  {label}
                </Link>
              ))}
              <span
                style={{
                  fontSize: 12.5,
                  color: LOW,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 500,
                }}
              >
                Made in India
                <span aria-hidden style={{ fontSize: 13 }}>&#127470;&#127475;</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

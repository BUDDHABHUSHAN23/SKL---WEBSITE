import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { usePageMeta } from '@/lib/usePageMeta';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Package, Phone, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';

const C = {
  text: '#0A0B14',
  mid: 'rgba(10,11,20,0.55)',
  low: 'rgba(10,11,20,0.38)',
  lowest: 'rgba(10,11,20,0.28)',
};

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
};

const WA_PHONE = '919819121717';

export default function Quote() {
  usePageMeta(
    'Request a Quote',
    'Share your load details — pickup, drop, cargo type — and a Shree Krishna Logistics coordinator will call back with a truck and a rate the same day.',
  );
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const ref = `SKL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const msg = [
      `Hi, I'd like to post a load. (Ref ${ref})`,
      ``,
      `Pickup: ${fd.get('pickup') || '-'}`,
      `Drop: ${fd.get('drop') || '-'}`,
      `Load type: ${fd.get('loadType') || '-'}`,
      `Weight (tons): ${fd.get('weight') || '-'}`,
      `Pickup date: ${fd.get('date') || '-'}`,
      `Name: ${fd.get('name') || '-'}`,
      `Phone: ${fd.get('phone') || '-'}`,
    ].join('%0A');
    window.open(`https://wa.me/${WA_PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
    setRefId(ref);
    setSubmitted(true);
  };

  return (
    <div
      className="quote-page"
      style={{ maxWidth: 760, margin: '0 auto', padding: '60px 40px 100px', width: '100%' }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <span className="chip" style={{ marginBottom: 16, display: 'inline-flex' }}>
          INSTANT QUOTE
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
          Request a Quote
        </h1>
        <p style={{ fontSize: 17, color: C.mid }}>
          Share your load details below. Our coordinator will call you back with a truck and a rate.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4 }}
          >
            <div className="liquid-strong" style={{ padding: '40px 44px' }}>
              <form onSubmit={handleSubmit}>
                {/* Section: Route */}
                <div style={{ marginBottom: 32 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        background: 'rgba(99,102,241,0.1)',
                        borderTop: '1px solid rgba(99,102,241,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <MapPin size={14} color="#6366F1" />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>
                      Route Details
                    </span>
                  </div>
                  <div
                    className="quote-field-grid"
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
                  >
                    <div>
                      <FieldLabel>Pickup Location</FieldLabel>
                      <input
                        required
                        name="pickup"
                        type="text"
                        placeholder="City, State"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <FieldLabel>Drop Location</FieldLabel>
                      <input
                        required
                        name="drop"
                        type="text"
                        placeholder="City, State"
                        style={inputStyle}
                      />
                    </div>
                  </div>
                </div>

                {/* Section: Load */}
                <div
                  style={{
                    marginBottom: 32,
                    paddingTop: 24,
                    borderTop: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        background: 'rgba(13,148,136,0.1)',
                        borderTop: '1px solid rgba(13,148,136,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Package size={14} color="#0D9488" />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>
                      Load Details
                    </span>
                  </div>
                  <div
                    className="quote-field-grid"
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
                  >
                    <div>
                      <FieldLabel>Load Type</FieldLabel>
                      <Select name="loadType" defaultValue="Full Truckload (FTL)">
                        <SelectTrigger
                          style={{ ...inputStyle, height: 46, cursor: 'pointer', paddingRight: 14 }}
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
                    <div>
                      <FieldLabel>Weight (Tons)</FieldLabel>
                      <input
                        required
                        name="weight"
                        type="number"
                        min="0.1"
                        step="0.1"
                        placeholder="e.g. 15"
                        style={inputStyle}
                      />
                    </div>
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <FieldLabel>Pickup Date</FieldLabel>
                    <input required name="date" type="date" style={inputStyle} />
                  </div>
                </div>

                {/* Section: Contact */}
                <div
                  style={{
                    marginBottom: 32,
                    paddingTop: 24,
                    borderTop: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        background: 'rgba(217,119,6,0.1)',
                        borderTop: '1px solid rgba(217,119,6,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <User size={14} color="#D97706" />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>
                      Contact Details
                    </span>
                  </div>
                  <div
                    className="quote-field-grid"
                    style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
                  >
                    <div>
                      <FieldLabel>Your Name</FieldLabel>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="Full Name"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <FieldLabel>Phone Number</FieldLabel>
                      <div style={{ position: 'relative' }}>
                        <Phone
                          size={13}
                          style={{
                            position: 'absolute',
                            left: 14,
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: C.lowest,
                            pointerEvents: 'none',
                          }}
                        />
                        <input
                          required
                          name="phone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          style={{ ...inputStyle, paddingLeft: 36 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-primary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    fontSize: 16,
                    padding: '16px 24px',
                  }}
                >
                  Send enquiry on WhatsApp <ArrowRight size={17} />
                </button>

                <p style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: C.lowest }}>
                  Free · No commitment · We usually reply the same day
                </p>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            style={{ textAlign: 'center' }}
          >
            <div className="liquid-strong" style={{ padding: '64px 44px' }}>
              {/* success glow */}
              <div
                style={{
                  position: 'absolute',
                  top: '30%',
                  left: '50%',
                  transform: 'translate(-50%,-50%)',
                  width: 400,
                  height: 200,
                  background: 'radial-gradient(ellipse, rgba(34,197,94,0.12) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                  pointerEvents: 'none',
                }}
              />

              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'rgba(34,197,94,0.1)',
                  borderTop: '1px solid rgba(34,197,94,0.5)',
                  borderLeft: '1px solid rgba(34,197,94,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8), 0 8px 24px rgba(34,197,94,0.15)',
                }}
              >
                <CheckCircle2 size={34} color="#16A34A" />
              </div>

              <h2
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  letterSpacing: '-1px',
                  color: C.text,
                  marginBottom: 12,
                }}
              >
                Enquiry received!
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: C.mid,
                  maxWidth: 400,
                  margin: '0 auto 32px',
                  lineHeight: 1.65,
                }}
              >
                We have your load details. Our coordinator will call you back within the day with a
                truck and a rate.
              </p>

              <div
                style={{
                  padding: '20px 32px',
                  background: 'rgba(255,255,255,0.55)',
                  borderTop: '1px solid rgba(255,255,255,0.95)',
                  borderLeft: '1px solid rgba(255,255,255,0.7)',
                  borderRight: '1px solid rgba(0,0,0,0.05)',
                  borderBottom: '1px solid rgba(0,0,0,0.06)',
                  borderRadius: 16,
                  display: 'inline-block',
                  marginBottom: 36,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,1)',
                }}
              >
                <div
                  style={{
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: C.lowest,
                    marginBottom: 8,
                  }}
                >
                  Reference ID
                </div>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    color: '#6366F1',
                  }}
                >
                  {refId}
                </div>
              </div>

              <div
                className="quote-success-actions"
                style={{ display: 'flex', justifyContent: 'center', gap: 12 }}
              >
                <Link href="/track" style={{ textDecoration: 'none' }}>
                  <button className="btn-primary" style={{ fontSize: 15, padding: '13px 28px' }}>
                    Track Shipment <ArrowRight size={16} />
                  </button>
                </Link>
                <button
                  className="btn-glass"
                  onClick={() => setSubmitted(false)}
                  style={{ fontSize: 15, padding: '13px 24px' }}
                >
                  Post Another
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

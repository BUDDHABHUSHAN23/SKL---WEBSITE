// import { motion } from 'framer-motion';
// import { Handshake, MapPin, ShieldCheck, Phone, ArrowRight } from 'lucide-react';
// import { Link } from 'wouter';
// import { usePageMeta } from '@/lib/usePageMeta';

// const C = {
//   text: '#0A0B14',
//   mid: 'rgba(10,11,20,0.55)',
//   low: 'rgba(10,11,20,0.38)',
//   lowest: 'rgba(10,11,20,0.28)',
// };

// const VALUES = [
//   {
//     icon: Handshake,
//     title: 'Straight talk',
//     desc: 'A single point of contact, real rates, and clear timelines. No surprises mid-shipment.',
//   },
//   {
//     icon: MapPin,
//     title: 'Right truck, right route',
//     desc: 'We know the drivers on your route — and we send the right vehicle for the load, not just any available truck.',
//   },
//   {
//     icon: ShieldCheck,
//     title: 'Every shipment tracked',
//     desc: 'Sender and receiver both track the load by delivery code. You always know where the truck is.',
//   },
//   {
//     icon: Phone,
//     title: 'Coordinator on call',
//     desc: 'One person handles your shipment end-to-end. You call them, not a call centre.',
//   },
// ];

// export default function About() {
//   usePageMeta(
//     'About us',
//     'Shree Krishna Logistics is a freight broker based in Navi Mumbai — arranging full-truckload transport across India with a carrier network in Vasai, Bhiwandi, Nashik, and Bhiwadi.',
//   );
//   return (
//     <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 40px 100px', width: '100%' }}>
//       {/* Hero */}
//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         animate={{ opacity: 1, y: 0 }}
//         style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto 80px' }}
//       >
//         <span className="chip" style={{ marginBottom: 18, display: 'inline-flex' }}>
//           ABOUT US
//         </span>
//         <h1
//           style={{
//             fontSize: 'clamp(32px,4.5vw,62px)',
//             fontWeight: 900,
//             letterSpacing: '-2.5px',
//             lineHeight: 1.08,
//             color: C.text,
//             marginTop: 14,
//             marginBottom: 24,
//           }}
//         >
//           A trusted freight broker,
//           <br />
//           <span className="text-gradient-blue">based out of Navi Mumbai.</span>
//         </h1>
//         <p style={{ fontSize: 18, lineHeight: 1.75, color: C.mid }}>
//           Shree Krishna Logistics arranges truck transport for shippers across India. We work as a
//           broker between the sender and the truck owner — sourcing the right vehicle from a trusted
//           carrier network in Vasai, Bhiwandi, Nashik and Bhiwadi, and coordinating each shipment
//           end-to-end.
//         </p>
//       </motion.div>

//       {/* What we do */}
//       <div
//         className="about-grid"
//         style={{
//           display: 'grid',
//           gridTemplateColumns: '1fr 1fr',
//           gap: 40,
//           alignItems: 'stretch',
//           marginBottom: 100,
//         }}
//       >
//         {/* Left card */}
//         <motion.div
//           initial={{ opacity: 0, x: -24 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//         >
//           <div
//             style={{
//               borderRadius: 24,
//               overflow: 'hidden',
//               height: '100%',
//               minHeight: 380,
//               position: 'relative',
//               background: 'linear-gradient(145deg, #E8EEFF, #D4DAFF)',
//               borderTop: '1px solid rgba(255,255,255,0.95)',
//               borderLeft: '1px solid rgba(255,255,255,0.7)',
//               borderRight: '1px solid rgba(0,0,0,0.05)',
//               borderBottom: '1px solid rgba(0,0,0,0.06)',
//               boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,1), 0 20px 60px rgba(99,102,241,0.12)',
//             }}
//           >
//             <div
//               style={{
//                 position: 'absolute',
//                 top: '20%',
//                 left: '20%',
//                 width: 200,
//                 height: 200,
//                 borderRadius: '50%',
//                 background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)',
//                 filter: 'blur(30px)',
//               }}
//             />
//             <div
//               style={{
//                 position: 'absolute',
//                 bottom: '20%',
//                 right: '15%',
//                 width: 160,
//                 height: 160,
//                 borderRadius: '50%',
//                 background: 'radial-gradient(circle, rgba(20,184,166,0.2) 0%, transparent 70%)',
//                 filter: 'blur(25px)',
//               }}
//             />
//             <div
//               style={{
//                 position: 'absolute',
//                 inset: 0,
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 padding: 40,
//               }}
//             >
//               <div style={{ textAlign: 'center' }}>
//                 <div style={{ fontSize: 64, marginBottom: 16 }}>🚛</div>
//                 <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 6 }}>
//                   Shree Krishna Logistics
//                 </div>
//                 <div style={{ fontSize: 13, fontWeight: 600, color: C.mid }}>
//                   Freight broking · Navi Mumbai
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Right — What we do */}
//         <motion.div
//           initial={{ opacity: 0, x: 24 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5, delay: 0.1 }}
//         >
//           <div className="liquid-strong" style={{ padding: '40px 36px', height: '100%' }}>
//             <div
//               style={{
//                 fontSize: 11,
//                 fontWeight: 700,
//                 letterSpacing: '0.14em',
//                 textTransform: 'uppercase',
//                 color: '#6366F1',
//                 marginBottom: 20,
//               }}
//             >
//               What we do
//             </div>
//             <h2
//               style={{
//                 fontSize: 24,
//                 fontWeight: 800,
//                 letterSpacing: '-0.8px',
//                 color: C.text,
//                 lineHeight: 1.25,
//                 marginBottom: 20,
//               }}
//             >
//               Between the shipper and the truck owner — we handle everything in the middle.
//             </h2>
//             <ul
//               style={{
//                 listStyle: 'none',
//                 padding: 0,
//                 margin: 0,
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: 14,
//               }}
//             >
//               {[
//                 'Take the load enquiry from the shipper — pickup, drop, cargo, weight.',
//                 'Match it to the right truck from our carrier network.',
//                 'Coordinate pickup, transit, and delivery — every checkpoint logged.',
//                 'Give the sender and receiver a delivery code so both can track the shipment.',
//                 'Handle POD and invoicing on delivery.',
//               ].map((line, i) => (
//                 <li
//                   key={i}
//                   style={{
//                     display: 'flex',
//                     gap: 12,
//                     fontSize: 14.5,
//                     color: C.mid,
//                     lineHeight: 1.6,
//                   }}
//                 >
//                   <span style={{ color: '#6366F1', fontWeight: 800, flexShrink: 0 }}>{i + 1}.</span>
//                   {line}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </motion.div>
//       </div>

//       {/* Stats — real */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         style={{ marginBottom: 100 }}
//       >
//         <div
//           className="stats-grid"
//           style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}
//         >
//           {[
//             {
//               value: '250+',
//               label: 'Cities Delivered To',
//               desc: 'From Kutch to Mangalore, Baddi to Yadadri.',
//             },
//             { value: '4', label: 'Loading Hubs', desc: 'Vasai · Bhiwandi · Nashik · Bhiwadi.' },
//             {
//               value: '100%',
//               label: 'Shipments Tracked',
//               desc: 'Every load logged and shared by delivery code.',
//             },
//           ].map((s, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 18 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: i * 0.1 }}
//             >
//               <div
//                 className="liquid liquid-hover liquid-shimmer"
//                 style={{ padding: '36px 32px', textAlign: 'center', height: '100%' }}
//               >
//                 <div
//                   className="text-gradient-blue"
//                   style={{
//                     fontSize: 48,
//                     fontWeight: 900,
//                     letterSpacing: '-2px',
//                     lineHeight: 1,
//                     marginBottom: 10,
//                   }}
//                 >
//                   {s.value}
//                 </div>
//                 <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>
//                   {s.label}
//                 </div>
//                 <div style={{ fontSize: 14, color: C.mid }}>{s.desc}</div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>

//       {/* Values */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         style={{ textAlign: 'center', marginBottom: 48 }}
//       >
//         <span className="chip" style={{ display: 'inline-flex', marginBottom: 14 }}>
//           HOW WE WORK
//         </span>
//         <h2
//           style={{
//             fontSize: 'clamp(26px,3vw,42px)',
//             fontWeight: 900,
//             letterSpacing: '-1px',
//             color: C.text,
//             marginTop: 14,
//           }}
//         >
//           What sets us apart
//         </h2>
//       </motion.div>

//       <div
//         className="values-grid"
//         style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(4,1fr)',
//           gap: 16,
//           marginBottom: 100,
//         }}
//       >
//         {VALUES.map((v, i) => (
//           <motion.div
//             key={i}
//             initial={{ opacity: 0, y: 18 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: i * 0.08 }}
//           >
//             <div
//               className="liquid liquid-shimmer liquid-hover"
//               style={{ padding: '28px 24px', height: '100%' }}
//             >
//               <div
//                 style={{
//                   width: 44,
//                   height: 44,
//                   borderRadius: 12,
//                   background: 'rgba(99,102,241,0.08)',
//                   borderTop: '1px solid rgba(99,102,241,0.25)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   marginBottom: 18,
//                   boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
//                 }}
//               >
//                 <v.icon size={20} color="#6366F1" />
//               </div>
//               <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>
//                 {v.title}
//               </h3>
//               <p style={{ fontSize: 13.5, lineHeight: 1.65, color: C.mid }}>{v.desc}</p>
//             </div>
//           </motion.div>
//         ))}
//       </div>

//       {/* CTA */}
//       <motion.div
//         initial={{ opacity: 0, y: 24 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//       >
//         <div
//           className="liquid-strong"
//           style={{ padding: '64px 52px', textAlign: 'center', position: 'relative' }}
//         >
//           <div
//             style={{
//               position: 'absolute',
//               top: '50%',
//               left: '50%',
//               transform: 'translate(-50%,-50%)',
//               width: 500,
//               height: 200,
//               background: 'radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)',
//               filter: 'blur(50px)',
//               pointerEvents: 'none',
//             }}
//           />
//           <h2
//             style={{
//               fontSize: 'clamp(26px,3vw,44px)',
//               fontWeight: 900,
//               letterSpacing: '-1.5px',
//               color: C.text,
//               marginBottom: 14,
//             }}
//           >
//             Have a load to move?
//           </h2>
//           <p style={{ fontSize: 17, color: C.mid, maxWidth: 440, margin: '0 auto 36px' }}>
//             Send us your route and cargo details. We'll come back with a truck and a rate.
//           </p>
//           <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
//             <Link href="/quote" style={{ textDecoration: 'none' }}>
//               <button className="btn-primary" style={{ fontSize: 15, padding: '13px 28px' }}>
//                 Request a Quote <ArrowRight size={15} />
//               </button>
//             </Link>
//             <Link href="/contact" style={{ textDecoration: 'none' }}>
//               <button className="btn-glass" style={{ fontSize: 15, padding: '13px 24px' }}>
//                 Talk to us
//               </button>
//             </Link>
//           </div>
//         </div>
//       </motion.div>

//       <style>{`
//         @media (max-width: 900px) {
//           .about-grid { grid-template-columns: 1fr !important; }
//           .values-grid { grid-template-columns: repeat(2,1fr) !important; }
//         }
//         @media (max-width: 700px) {
//           .stats-grid { grid-template-columns: 1fr !important; }
//         }
//         @media (max-width: 520px) {
//           .values-grid { grid-template-columns: 1fr !important; }
//         }
//       `}</style>
//     </div>
//   );
// }
import { usePageMeta } from '@/lib/usePageMeta';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ClipboardCheck,
  Clock,
  Handshake,
  MapPin,
  Network,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react';
import { Link } from 'wouter';

const C = {
  text: '#0A0B14',
  mid: 'rgba(10,11,20,0.55)',
  low: 'rgba(10,11,20,0.38)',
  lowest: 'rgba(10,11,20,0.28)',
};

const VALUES = [
  {
    icon: Handshake,
    title: 'Straight talk',
    desc: 'A single point of contact, real rates, and clear timelines. No surprises mid-shipment.',
  },
  {
    icon: MapPin,
    title: 'Right truck, right route',
    desc: 'We know the drivers on your route — and we send the right vehicle for the load, not just any available truck.',
  },
  {
    icon: ShieldCheck,
    title: 'Every shipment tracked',
    desc: 'Sender and receiver both track the load by delivery code. You always know where the truck is.',
  },
  {
    icon: Phone,
    title: 'Coordinator on call',
    desc: 'One person handles your shipment end-to-end. You call them, not a call centre.',
  },
];

const PROCESS = [
  {
    icon: ClipboardCheck,
    title: 'Enquiry & rate',
    desc: 'Share pickup, drop, cargo type, and weight. We come back with a truck option and a rate, usually within the hour.',
  },
  {
    icon: Truck,
    title: 'Truck sourced',
    desc: "We match the load to a vehicle from our carrier network — the right size and body type for what's moving, not just whatever is free.",
  },
  {
    icon: MapPin,
    title: 'Pickup & transit',
    desc: 'Loading is confirmed, a delivery code is issued, and the shipment is checked in at every major point along the route.',
  },
  {
    icon: PackageCheck,
    title: 'Delivery & POD',
    desc: 'Goods are delivered, proof of delivery is collected, and the invoice is raised — no chasing required on your end.',
  },
];

const COVERAGE = [
  { region: 'Vasai', note: 'Primary loading hub for west-line cargo' },
  { region: 'Bhiwandi', note: 'Warehousing-heavy freight, high truck density' },
  { region: 'Nashik', note: 'North Maharashtra and Gujarat-bound loads' },
  { region: 'Bhiwadi', note: 'NCR corridor and north India dispatch' },
];

export default function About() {
  usePageMeta(
    'About us',
    'Shree Krishna Logistics is a freight broker based in Navi Mumbai — arranging full-truckload transport across India with a carrier network in Vasai, Bhiwandi, Nashik, and Bhiwadi.',
  );
  return (
    <div className="page-container">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto 80px' }}
      >
        <span className="chip" style={{ marginBottom: 18, display: 'inline-flex' }}>
          ABOUT US
        </span>
        <h1
          style={{
            fontSize: 'clamp(32px,4.5vw,62px)',
            fontWeight: 900,
            letterSpacing: '-2.5px',
            lineHeight: 1.08,
            color: C.text,
            marginTop: 14,
            marginBottom: 24,
          }}
        >
          A trusted freight broker,
          <br />
          <span className="text-gradient-blue">based out of Navi Mumbai.</span>
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.75, color: C.mid }}>
          Shree Krishna Logistics arranges truck transport for shippers across India. We work as a
          broker between the sender and the truck owner — sourcing the right vehicle from a trusted
          carrier network in Vasai, Bhiwandi, Nashik and Bhiwadi, and coordinating each shipment
          end-to-end, from the first enquiry to proof of delivery.
        </p>
      </motion.div>

      {/* What we do */}
      <div
        className="about-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 40,
          alignItems: 'stretch',
          marginBottom: 80,
        }}
      >
        {/* Left card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            style={{
              borderRadius: 24,
              overflow: 'hidden',
              height: '100%',
              minHeight: 420,
              position: 'relative',
              background: '#101924',
              border: '1px solid rgba(255,255,255,0.16)',
              boxShadow: '0 24px 60px rgba(16,25,36,0.2)',
            }}
          >
            <img
              src="/about-truck.png"
              alt="Freight truck travelling on a highway"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                opacity: 0.9,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(8,15,24,0.18) 0%, rgba(8,15,24,0.02) 40%, rgba(8,15,24,0.88) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 20,
                left: 20,
                right: 20,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  padding: '7px 11px',
                  border: '1px solid rgba(255,255,255,0.22)',
                  borderRadius: 100,
                  background: 'rgba(8,15,24,0.38)',
                  color: 'rgba(255,255,255,0.86)',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(10px)',
                }}
              >
                On the road
              </span>
              <span style={{ color: 'rgba(255,255,255,0.72)', fontSize: 11, fontWeight: 600 }}>
                INDIA · 01
              </span>
            </div>
            <div
              style={{
                position: 'absolute',
                left: 20,
                right: 20,
                bottom: 20,
                padding: '16px 18px',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 14,
                background: 'rgba(8,15,24,0.48)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                color: '#fff',
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 750, marginBottom: 5 }}>
                Shree Krishna Logistics
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.72)' }}>
                Freight broking · Navi Mumbai
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — What we do */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="liquid-strong" style={{ padding: '40px 36px', height: '100%' }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#6366F1',
                marginBottom: 20,
              }}
            >
              What we do
            </div>
            <h2
              style={{
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: '-0.8px',
                color: C.text,
                lineHeight: 1.25,
                marginBottom: 20,
              }}
            >
              Between the shipper and the truck owner — we handle everything in the middle.
            </h2>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              {[
                'Take the load enquiry from the shipper — pickup, drop, cargo, weight.',
                'Match it to the right truck from our carrier network.',
                'Coordinate pickup, transit, and delivery — every checkpoint logged.',
                'Give the sender and receiver a delivery code so both can track the shipment.',
                'Handle POD and invoicing on delivery.',
              ].map((line, i) => (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    gap: 12,
                    fontSize: 14.5,
                    color: C.mid,
                    lineHeight: 1.6,
                  }}
                >
                  <span style={{ color: '#6366F1', fontWeight: 800, flexShrink: 0 }}>{i + 1}.</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Process timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <span className="chip" style={{ display: 'inline-flex', marginBottom: 14 }}>
          HOW A SHIPMENT MOVES
        </span>
        <h2
          style={{
            fontSize: 'clamp(26px,3vw,42px)',
            fontWeight: 900,
            letterSpacing: '-1px',
            color: C.text,
            marginTop: 14,
          }}
        >
          From enquiry to delivery
        </h2>
        <p style={{ fontSize: 15.5, color: C.mid, maxWidth: 560, margin: '14px auto 0' }}>
          Four steps, one coordinator, no handoffs between departments.
        </p>
      </motion.div>

      <div
        className="process-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 16,
          marginBottom: 100,
        }}
      >
        {PROCESS.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <div
              className="liquid liquid-shimmer liquid-hover"
              style={{ padding: '28px 24px', height: '100%', position: 'relative' }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: 'rgba(99,102,241,0.4)',
                  letterSpacing: '0.05em',
                  marginBottom: 14,
                }}
              >
                STEP {i + 1}
              </div>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(99,102,241,0.08)',
                  borderTop: '1px solid rgba(99,102,241,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
                }}
              >
                <p.icon size={20} color="#6366F1" />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>
                {p.title}
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: C.mid }}>{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats — real */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: 100 }}
      >
        <div
          className="stats-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}
        >
          {[
            {
              value: '40+',
              label: 'Cities Delivered To',
              desc: 'From Kutch to Mangalore, Baddi to Yadadri.',
            },
            { value: '4', label: 'Loading Hubs', desc: 'Vasai · Bhiwandi · Nashik · Bhiwadi.' },
            {
              value: '100%',
              label: 'Shipments Tracked',
              desc: 'Every load logged and shared by delivery code.',
            },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div
                className="liquid liquid-hover liquid-shimmer"
                style={{ padding: '36px 32px', textAlign: 'center', height: '100%' }}
              >
                <div
                  className="text-gradient-blue"
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    letterSpacing: '-2px',
                    lineHeight: 1,
                    marginBottom: 10,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 14, color: C.mid }}>{s.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Coverage / hub network */}
      <div
        className="coverage-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 40,
          alignItems: 'stretch',
          marginBottom: 100,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="liquid-strong" style={{ padding: '40px 36px', height: '100%' }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#6366F1',
                marginBottom: 20,
              }}
            >
              Our network
            </div>
            <h2
              style={{
                fontSize: 24,
                fontWeight: 800,
                letterSpacing: '-0.8px',
                color: C.text,
                lineHeight: 1.25,
                marginBottom: 20,
              }}
            >
              Four hubs, one dispatch desk.
            </h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, color: C.mid, marginBottom: 24 }}>
              Rather than owning a fleet, we work with a vetted network of truck owners across four
              loading points. That means more trucks to choose from for your route, and no single
              point of failure if one vehicle falls through.
            </p>
            <div className="coverage-meta" style={{ display: 'flex', gap: 20 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  color: C.low,
                  fontWeight: 600,
                }}
              >
                <Warehouse size={16} color="#6366F1" /> 4 hubs
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  color: C.low,
                  fontWeight: 600,
                }}
              >
                <Network size={16} color="#6366F1" /> Pan-India
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  color: C.low,
                  fontWeight: 600,
                }}
              >
                <Clock size={16} color="#6366F1" /> Same-day rates
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
            {COVERAGE.map((h, i) => (
              <div
                key={i}
                className="liquid liquid-hover"
                style={{
                  padding: '18px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flex: 1,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <MapPin size={17} color="#6366F1" />
                  <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{h.region}</span>
                </div>
                <span style={{ fontSize: 13, color: C.mid, textAlign: 'right', maxWidth: 220 }}>
                  {h.note}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <span className="chip" style={{ display: 'inline-flex', marginBottom: 14 }}>
          HOW WE WORK
        </span>
        <h2
          style={{
            fontSize: 'clamp(26px,3vw,42px)',
            fontWeight: 900,
            letterSpacing: '-1px',
            color: C.text,
            marginTop: 14,
          }}
        >
          What sets us apart
        </h2>
      </motion.div>

      <div
        className="values-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 16,
          marginBottom: 100,
        }}
      >
        {VALUES.map((v, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <div
              className="liquid liquid-shimmer liquid-hover"
              style={{ padding: '28px 24px', height: '100%' }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(99,102,241,0.08)',
                  borderTop: '1px solid rgba(99,102,241,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8)',
                }}
              >
                <v.icon size={20} color="#6366F1" />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 8 }}>
                {v.title}
              </h3>
              <p style={{ fontSize: 13.5, lineHeight: 1.65, color: C.mid }}>{v.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div
          className="liquid-strong"
          style={{ padding: '64px 52px', textAlign: 'center', position: 'relative' }}
        >
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%,-50%)',
              width: 500,
              height: 200,
              background: 'radial-gradient(ellipse, rgba(99,102,241,0.1) 0%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
            }}
          />
          <h2
            style={{
              fontSize: 'clamp(26px,3vw,44px)',
              fontWeight: 900,
              letterSpacing: '-1.5px',
              color: C.text,
              marginBottom: 14,
            }}
          >
            Have a load to move?
          </h2>
          <p style={{ fontSize: 17, color: C.mid, maxWidth: 440, margin: '0 auto 36px' }}>
            Send us your route and cargo details. We'll come back with a truck and a rate.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link href="/quote" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ fontSize: 15, padding: '13px 28px' }}>
                Request a Quote <ArrowRight size={15} />
              </button>
            </Link>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <button className="btn-glass" style={{ fontSize: 15, padding: '13px 24px' }}>
                Talk to us
              </button>
            </Link>
          </div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid, .coverage-grid { grid-template-columns: 1fr !important; }
          .values-grid, .process-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 700px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 520px) {
          .values-grid, .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

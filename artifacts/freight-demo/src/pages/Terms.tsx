import { usePageMeta } from '@/lib/usePageMeta';
import { motion } from 'framer-motion';

const C = { text: '#0A0B14', mid: 'rgba(10,11,20,0.62)', low: 'rgba(10,11,20,0.42)' };

const LAST_UPDATED = '6 July 2026';

export default function Terms() {
  usePageMeta(
    'Terms of Service',
    'Terms governing use of this website and freight-broking services provided by Shree Krishna Logistics.',
  );
  return (
    <div
      className="legal-page"
      style={{ maxWidth: 820, margin: '0 auto', padding: '60px 40px 100px', width: '100%' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: 32 }}
      >
        <span className="chip" style={{ display: 'inline-flex', marginBottom: 14 }}>
          TERMS
        </span>
        <h1
          style={{
            fontSize: 'clamp(30px,4vw,50px)',
            fontWeight: 900,
            letterSpacing: '-1.8px',
            color: C.text,
            lineHeight: 1.1,
          }}
        >
          Terms of Service
        </h1>
        <p style={{ fontSize: 14, color: C.low, marginTop: 10 }}>Last updated: {LAST_UPDATED}</p>
      </motion.div>

      <div
        style={{
          fontSize: 15.5,
          lineHeight: 1.75,
          color: C.mid,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <p>
          These Terms of Service govern your use of this website and any freight-broking services
          provided by Shree Krishna Logistics (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the
          site or engaging us for a shipment, you agree to these terms.
        </p>

        <Section title="1. What we do">
          Shree Krishna Logistics operates as a freight broker in India. We arrange the movement of
          full-truckload cargo by matching a shipper&rsquo;s load with a carrier from our network.
          The physical transport is performed by an independent carrier; we are not the carrier of
          the goods.
        </Section>

        <Section title="2. Quotes and enquiries">
          Any quotation shared on the website, over WhatsApp, phone, or email is an estimate based
          on the details you provide and prevailing market rates. Final rates are confirmed only
          after we accept a specific load and issue a written booking confirmation or LR.
        </Section>

        <Section title="3. Your obligations">
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li>
              Provide accurate cargo details — nature of goods, weight, dimensions, packaging, and
              value.
            </li>
            <li>
              Ensure the goods are lawful to transport and comply with all applicable state and
              central regulations.
            </li>
            <li>
              Provide correct pickup and drop addresses, contact persons, and any documentation
              required (e-way bill, invoices, permits).
            </li>
            <li>
              Load and unload within the free time agreed; detention charges may apply beyond that.
            </li>
          </ul>
        </Section>

        <Section title="4. Payments">
          Freight charges are payable per the terms agreed at the time of booking (advance, at
          delivery, or against invoice with credit). Late payments may attract interest as per the
          invoice. GST, tolls, permits, and other statutory charges are extra unless expressly
          agreed otherwise.
        </Section>

        <Section title="5. Liability">
          Our role is limited to broking the shipment. Liability for loss or damage to the cargo in
          transit lies with the carrier and, where applicable, the cargo insurer. We recommend that
          all high-value shipments be separately insured. Our aggregate liability for any dispute
          arising out of a shipment is limited to the freight amount we charged for that shipment.
        </Section>

        <Section title="6. Cargo insurance">
          Cargo insurance is not automatically included in freight charges unless we confirm it in
          writing. If you need transit insurance, please tell us at the time of booking so we can
          arrange it or you can arrange it directly.
        </Section>

        <Section title="7. Force majeure">
          We are not liable for delays or non-performance caused by events outside our reasonable
          control — including strikes, road closures, natural disasters, curfews, accidents, or
          government actions.
        </Section>

        <Section title="8. Tracking codes">
          The delivery code shown on our Track page is for informational use by the sender and
          receiver of a shipment. Do not share the code publicly. We may reset codes or shipment
          records if we detect misuse.
        </Section>

        <Section title="9. Website use">
          You may not attempt to disrupt, reverse-engineer, or extract data from this website by
          automated means. The content and design of the site are our property and may not be copied
          without permission.
        </Section>

        <Section title="10. Governing law">
          These terms are governed by the laws of India. Any dispute will be subject to the
          exclusive jurisdiction of the courts at Navi Mumbai, Maharashtra.
        </Section>

        <Section title="11. Contact">
          Questions about these terms? Write to us at
          <a href="mailto:logistikssk@gmail.com" style={{ color: '#29488C' }}>
            {' '}
            logistikssk@gmail.com
          </a>{' '}
          or call
          <a href="tel:+919819121717" style={{ color: '#29488C' }}>
            {' '}
            +91 98191 21717
          </a>
          .
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2
        style={{
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: '-0.4px',
          color: '#0A0B14',
          marginBottom: 10,
        }}
      >
        {title}
      </h2>
      <div>{children}</div>
    </div>
  );
}

import { usePageMeta } from '@/lib/usePageMeta';
import { motion } from 'framer-motion';

const C = { text: '#0A0B14', mid: 'rgba(10,11,20,0.62)', low: 'rgba(10,11,20,0.42)' };

const LAST_UPDATED = '6 July 2026';

export default function Privacy() {
  usePageMeta(
    'Privacy Policy',
    'How Shree Krishna Logistics handles personal information you share on this website or through enquiries — compliant with the DPDP Act 2023.',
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
          PRIVACY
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
          Privacy Policy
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
          This Privacy Policy explains how Shree Krishna Logistics (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) handles personal information you provide when you use this website or
          contact us for freight services. We follow the Digital Personal Data Protection Act, 2023
          (DPDP Act) and the Information Technology Act, 2000.
        </p>

        <Section title="1. Who we are">
          Shree Krishna Logistics is a freight broking business based at CBD Belapur, Navi Mumbai,
          Maharashtra, India. We arrange full-truckload road transport between shippers and truck
          operators. You can reach us at
          <a href="mailto:logistikssk@gmail.com" style={{ color: '#29488C' }}>
            {' '}
            logistikssk@gmail.com
          </a>{' '}
          or
          <a href="tel:+919819121717" style={{ color: '#29488C' }}>
            {' '}
            +91 98191 21717
          </a>
          .
        </Section>

        <Section title="2. Information we collect">
          <ul style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li>
              <strong>Contact details</strong> — name, phone number, email, and company you share
              via our website forms or over WhatsApp / phone / email.
            </li>
            <li>
              <strong>Shipment details</strong> — pickup and drop locations, cargo type, weight,
              dates, and LR/vehicle references needed to arrange transport.
            </li>
            <li>
              <strong>Delivery-code lookups</strong> — the tracking code you enter on the Track
              page.
            </li>
            <li>
              <strong>Basic technical data</strong> — device / browser information collected by
              standard server logs when you visit the site.
            </li>
          </ul>
        </Section>

        <Section title="3. How we use it">
          We use your information only to (a) respond to your enquiry and quote your load, (b)
          coordinate the shipment end-to-end with the carrier and receiver, (c) share tracking
          status with the sender and receiver, and (d) meet legal / tax obligations such as
          invoicing. We do not sell or rent your personal information to third parties.
        </Section>

        <Section title="4. WhatsApp and phone">
          Several forms on this site open WhatsApp to send us the details you enter. Your message is
          delivered to us via WhatsApp&rsquo;s service under their own privacy terms. If you call or
          SMS the numbers listed on the site, we may retain the call log for coordination purposes.
        </Section>

        <Section title="5. Who we share it with">
          We share only the minimum details needed with the carrier assigned to your shipment (e.g.
          pickup / drop address, contact number of the on-site person, cargo details). We may also
          share information with our accountants, bankers, or authorities if we are legally required
          to.
        </Section>

        <Section title="6. How long we keep it">
          Enquiry and shipment records are kept for as long as needed to run the shipment and to
          meet accounting / statutory requirements (typically 8 years for tax records under Indian
          law). After that we securely delete or anonymise the data.
        </Section>

        <Section title="7. Your rights">
          Under the DPDP Act you have the right to (a) access the personal data we hold about you,
          (b) ask us to correct or update it, (c) withdraw consent for future contact, and (d)
          request deletion, subject to any legal retention obligations. To exercise any of these,
          email us at
          <a href="mailto:logistikssk@gmail.com" style={{ color: '#29488C' }}>
            {' '}
            logistikssk@gmail.com
          </a>
          .
        </Section>

        <Section title="8. Security">
          We take reasonable technical and organisational measures to protect the information we
          hold. However, no system is fully secure — please do not share sensitive personal
          information (such as bank / card details) over the enquiry forms.
        </Section>

        <Section title="9. Cookies">
          This website uses only essential cookies required to run the site. We do not use tracking
          or advertising cookies.
        </Section>

        <Section title="10. Changes to this policy">
          We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the
          top will always reflect the current version.
        </Section>

        <Section title="11. Grievance officer">
          For any privacy-related complaint or request, please write to us at
          <a href="mailto:logistikssk@gmail.com" style={{ color: '#29488C' }}>
            {' '}
            logistikssk@gmail.com
          </a>{' '}
          with the subject line &ldquo;Privacy&rdquo;. We&rsquo;ll respond within a reasonable time.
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

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function FadeUp({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}>
      {children}
    </motion.div>
  );
}

const before = [
  { icon: '📵', text: 'Calls go to voicemail after hours' },
  { icon: '💸', text: 'Lose $3,000-$30,000+ per missed job while competitors answer' },
  { icon: '😤', text: 'Customers call your competitor instead' },
  { icon: '🗂️', text: 'Manually log calls into your CRM' },
  { icon: '😴', text: 'Zero coverage on weekends & holidays' },
  { icon: '🤷', text: "No idea how many leads you're losing" },
];

const after = [
  { icon: '✅', text: 'Every call answered in under 1 second' },
  { icon: '💰', text: 'Every lead captured and booked automatically' },
  { icon: '🏆', text: 'You get the job before they even hang up' },
  { icon: '🔄', text: 'Auto-syncs to ServiceTitan, HubSpot, GHL' },
  { icon: '🌙', text: '24/7/365 - Ava never sleeps or calls in sick' },
  { icon: '💵', text: 'Costs far less than the $180+/day a full-time receptionist does' },
];

export function AvaComparison() {
  return (
    <section
      id="ava-comparison"
      style={{
        padding: 'clamp(56px, 6vw, 84px) 24px',
        maxWidth: '1100px',
        margin: '0 auto'}}
    >
      <div style={{ textAlign: 'center', marginBottom: '40px'}}>
        <p
          style={{
            fontSize: '0.8125rem',
            letterSpacing: '0.14em',
            color: '#0066FF',
            fontWeight: 700,
            marginBottom: '16px',
            textTransform: 'uppercase'}}
        >
          The Difference Is Immediate
        </p>
        <h2
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 800,
            color: '#1A2233',
            lineHeight: 1.2,
            margin: 0}}
        >
          Your Roofing Business,{' '}
          <span
            style={{ color: '#0066FF'}}
          >
            Before and After Ava
          </span>
        </h2>
        <p
          style={{
            fontSize: '0.98rem',
            color: 'rgba(26,34,51,0.85)',
            lineHeight: 1.65,
            maxWidth: '760px',
            margin: '18px auto 0'}}
        >
          Teo Roofing booked 582 appointments in 12 months - that's $4.1M+ in
          revenue they would have left on the table. Now replicated across 42+ companies.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '24px'}}
        className="comparison-grid"
      >
        <FadeUp delay={0}>
          <div
            style={{
              background: 'rgba(239,68,68,0.070)',
              border: '1px solid rgba(239,68,68,0.26)',
              borderRadius: '20px',
              padding: '32px'}}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '28px'}}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#EF4444',
                  boxShadow: '0 8px 28px rgba(11,20,38,0.08)'}}
              />
              <span
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#DC2626',
                  textTransform: 'uppercase'}}
              >
                Without Ava
              </span>
            </div>
            {before.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  marginBottom: i < before.length - 1 ? '16px' : 0,
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: 'rgba(239,68,68,0.056)'}}
              >
                <span style={{ fontSize: '1.1rem', flexShrink: 0}}>{item.icon}</span>
                <span style={{ fontSize: '0.9375rem', color: 'rgba(26,34,51,0.85)', lineHeight: 1.5}}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div
            style={{
              background: 'rgba(0,102,255,0.056)',
              border: '1px solid rgba(0,102,255,0.35)',
              borderRadius: '20px',
              padding: '32px',
              boxShadow: '0 8px 28px rgba(11,20,38,0.08)'}}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '28px'}}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: 'rgba(0,102,255,0.120)',
                  boxShadow: '0 8px 28px rgba(11,20,38,0.08)',
                  animation: 'pulse 2s ease-in-out infinite'}}
              />
              <span
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  color: '#0066FF',
                  textTransform: 'uppercase'}}
              >
                With Ava
              </span>
            </div>
            {after.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  marginBottom: i < after.length - 1 ? '16px' : 0,
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: 'rgba(0,102,255,0.042)'}}
              >
                <span style={{ fontSize: '1.1rem', flexShrink: 0}}>{item.icon}</span>
                <span style={{ fontSize: '0.9375rem', color: '#1A2233', lineHeight: 1.5}}>
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .comparison-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

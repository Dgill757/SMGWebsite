import { SERVICE_LINKS } from '@/data/serviceLinks';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { MAKE_WEBHOOK_URL, getJourney, journeySummary } from '@/lib/journey';

const WEBHOOK_URL = MAKE_WEBHOOK_URL;

const EXPLORE = [
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Results and case studies', href: '/results' },
  { label: 'What we build', href: '/what-we-build' },
  { label: 'Hear it live', href: '/voice-demos' },
  { label: 'Free calculator', href: '/calculator' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Who we serve', href: '/industries' },
  { label: 'Articles', href: '/articles' },
];

const LEGAL = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'GDPR Compliance', href: '/gdpr-compliance' },
];

const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/summitsystemshq/' },
  { label: 'Instagram', href: 'https://www.instagram.com/summitsystemshq/' },
  { label: 'Facebook', href: 'https://www.facebook.com/summitsystemshq' },
];

const colHead = 'font-display text-xs font-bold uppercase tracking-[0.14em] text-white/60';
const linkCls = 'text-[15px] text-white/80 hover:text-white hover:underline';

const Footer: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [hp, setHp] = useState(''); // honeypot: real people never see or fill this

  // If the visitor already told us about their business in this tab, pre-fill the form (nothing is sent until they press the button).
  useEffect(() => {
    const fill = () => {
      const j = getJourney();
      if (!j.trade && !j.name && !j.phone && !j.email) return;
      setForm((f) => ({
        name: f.name || j.name || '',
        email: f.email || j.email || '',
        phone: f.phone || j.phone || '',
        message: f.message || (j.trade ? `${journeySummary(j)}.` : ''),
      }));
    };
    fill();
    window.addEventListener('svai:journey-done', fill);
    return () => window.removeEventListener('svai:journey-done', fill);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) { setStatus('success'); return; } // bot: pretend it worked, send nothing
    setStatus('loading');
    const ctrl = new AbortController();
    const t = window.setTimeout(() => ctrl.abort(), 10000);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({ ...form, source: 'footer-contact', timestamp: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(t);
    }
  };

  const field =
    'w-full rounded-lg border border-white/20 bg-white/5 px-3.5 py-3 text-[15px] text-white placeholder:text-white/50 focus:border-summit-cyan focus:outline-none focus:ring-1 focus:ring-summit-cyan';

  return (
    <footer className="bg-[#08101F] text-white">
      <div className="h-1 bg-gradient-to-r from-summit-cyan via-summit-blue to-summit-indigo" aria-hidden="true" />
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.3fr]">
          <div>
            <img src="/assets/summitvoiceai-logo-522.webp" alt="Summit Voice AI" width={190} height={44} loading="lazy" className="h-10 w-auto" />
            <p className="mt-3 font-display text-sm font-medium text-summit-cyan">
              {COMPANY.brand}, a division of{' '}
              <a href={COMPANY.sites.systems} className="underline decoration-summit-cyan/40 underline-offset-4 hover:decoration-summit-cyan">
                {COMPANY.parent}
              </a>
            </p>
            <p className="mt-3 max-w-[300px] text-[15px] leading-relaxed text-white/70">
              A voice AI receptionist that answers every call, books the job and follows up, built for roofers and home service companies nationwide. Sister divisions: Summit Marketing Group (SEO and websites) and Summit Estimates (roof estimating).
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] text-white/85">
              <li>
                <a href={COMPANY.phoneHref} className="inline-flex items-center gap-2 hover:underline">
                  <Phone size={15} className="text-summit-cyan" aria-hidden="true" /> {COMPANY.phone}
                </a>
              </li>
              <li>
                <a href={COMPANY.emailHref} className="inline-flex items-center gap-2 hover:underline">
                  <Mail size={15} className="text-summit-cyan" aria-hidden="true" /> {COMPANY.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="mt-1 shrink-0 text-summit-cyan" aria-hidden="true" />
                <address className="not-italic">{COMPANY.address.line}</address>
              </li>
            </ul>
          </div>

          <nav aria-label="Explore">
            <h2 className={colHead}>Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('/#') ? (
                    <a href={l.href} className={linkCls}>{l.label}</a>
                  ) : (
                    <Link to={l.href} className={linkCls}>{l.label}</Link>
                  )}
                </li>
              ))}
              <li>
                <a href={BOOKING_LINKS.book} className={linkCls}>Book a 30 minute call</a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className={colHead}>Legal</h2>
            <ul className="mt-4 space-y-2.5">
              {LEGAL.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <h2 className={`${colHead} mt-7`}>Follow</h2>
            <ul className="mt-4 space-y-2.5">
              {SOCIAL.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={colHead}>Send us a message</h2>
            {status === 'success' ? (
              <p role="status" className="mt-4 rounded-lg border border-summit-cyan/40 bg-summit-cyan/10 p-4 text-[15px] text-white">
                Thanks. We got your message and will reply soon. If it is urgent, call {COMPANY.phone}.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate={false}>
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="ft-company-site">Leave this empty</label>
                  <input id="ft-company-site" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
                </div>
                <div>
                  <label htmlFor="ft-name" className="sr-only">Name</label>
                  <input id="ft-name" required autoComplete="name" placeholder="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ft-email" className="sr-only">Email</label>
                    <input id="ft-email" type="email" required autoComplete="email" placeholder="Email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label htmlFor="ft-phone" className="sr-only">Phone</label>
                    <input id="ft-phone" type="tel" autoComplete="tel" placeholder="Phone" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label htmlFor="ft-msg" className="sr-only">Message</label>
                  <textarea id="ft-msg" rows={3} placeholder="How can we help?" className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full rounded-lg bg-summit-blue px-4 py-3 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#0058dd] disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending...' : 'Send message'}
                </button>
                <p className="text-[12.5px] leading-snug text-white/60">
                  By sending this you agree we may contact you about your message. See our <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
                </p>
                {status === 'error' && (
                  <p role="alert" className="text-sm text-[#ff9aa2]">
                    That did not go through. Please call {COMPANY.phone} or email {COMPANY.email}.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <nav aria-label="Services" className="mt-12 border-t border-white/10 pt-6">
          <h2 className={colHead}>Services</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[14px]">
            {SERVICE_LINKS.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className={linkCls}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.brand}. A division of{' '}
            <a href={COMPANY.sites.systems} className="underline decoration-white/30 underline-offset-4 hover:text-white">
              {COMPANY.parent}
            </a>
            .
          </p>
          <p>{COMPANY.address.line}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

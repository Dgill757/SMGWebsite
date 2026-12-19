import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { PageCTA } from '@/components/layout/Section';
import { SEO, getBreadcrumbSchema, getFAQSchema, getSystemsServiceSchema } from '@/lib/seo';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { SERVICES, getService } from '@/data/services';
import NotFound from '@/pages/NotFound';

const ServicePage: React.FC = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <NotFound />;
  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        keywords={service.keywords}
        canonical={`/services/${service.slug}`}
        schema={[
          getSystemsServiceSchema(service.slug, service.title, service.metaDescription, service.keywords[0]),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/#what-we-build' },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          getFAQSchema(service.faqs),
        ]}
      />
      <main id="main" className="bg-[#070D1A] text-white">
        {/* Hero: the promise on the left, exactly what is included on the right, so nobody has to scroll to find out. */}
        <section aria-labelledby="service-heading" className="relative isolate overflow-hidden pb-14 pt-[100px] sm:pb-20 sm:pt-[120px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: 'radial-gradient(55% 70% at 88% 0%, rgba(0,102,255,0.22), transparent 70%), linear-gradient(180deg, #070D1A 0%, #0B1426 100%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[6%] -top-[4%] -z-10 hidden w-[62%] max-w-[980px] opacity-[0.42] lg:block"
            style={{
              WebkitMaskImage: 'radial-gradient(ellipse 60% 62% at 58% 42%, #000 30%, transparent 78%)',
              maskImage: 'radial-gradient(ellipse 60% 62% at 58% 42%, #000 30%, transparent 78%)',
            }}
          >
            <img src="/hero/summit-1280.webp" width={1280} height={723} alt="" decoding="async" className="block h-auto w-full" />
          </div>

          <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-14 lg:px-8">
            <div>
              <nav aria-label="Breadcrumb" className="t-small flex items-center gap-2 text-[color:var(--on-dark-muted)]">
                <Link to="/" className="inline-flex min-h-[44px] items-center transition-colors hover:text-white">Home</Link>
                <span aria-hidden="true">/</span>
                <Link to="/what-we-build" className="inline-flex min-h-[44px] items-center transition-colors hover:text-white">Services</Link>
              </nav>
              <p className="t-eyebrow mt-2 text-[color:var(--on-dark-muted)]">{service.division}</p>
              <h1 id="service-heading" className="t-h1 mt-3 text-white" style={{ maxWidth: 'min(100%, 20ch)', textWrap: 'balance' }}>
                {/* Keep hyphenated words ("follow-up") on one line. */}
                {service.title.split(' ').map((w, i) => (
                  <React.Fragment key={i}>
                    {i > 0 && ' '}
                    {w.includes('-') ? <span className="whitespace-nowrap">{w}</span> : w}
                  </React.Fragment>
                ))}
              </h1>
              <p className="t-lede mt-5 text-[color:var(--on-dark-body)]">{service.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={BOOKING_LINKS.book} className="btn-1">Book a 30 minute call</a>
                <a href={COMPANY.phoneHref} className="btn-2">
                  <Phone size={17} aria-hidden="true" />
                  Hear it live: {COMPANY.phone}
                </a>
              </div>
            </div>

            <aside aria-labelledby="included-heading" className="rounded-[20px] border border-white/10 bg-[#0E1830]/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-7">
              <h2 id="included-heading" className="t-h3 text-white">What is included</h2>
              <ul className="mt-5 space-y-3.5">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[15.5px] leading-snug text-[color:var(--on-dark-body)]">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-summit-cyan/[0.12] text-summit-cyan">
                      <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/[0.08] pt-4 text-[13px] text-[color:var(--on-dark-muted)]">Exactly what you get is written in your Order Form.</p>
            </aside>
          </div>
        </section>

        {/* How it works: the page's own paragraphs, set as numbered steps. */}
        <section aria-labelledby="service-how-heading" className="border-t border-white/[0.06] bg-[#0B1426] py-[var(--section-y)]">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-8">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="t-eyebrow text-[color:var(--on-dark-muted)]">The short version</p>
              <h2 id="service-how-heading" className="t-h2 mt-3 text-white">
                How it works <span className="t-dim">for your company.</span>
              </h2>
            </div>
            <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {service.body.map((p, i) => (
                <li key={p} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-6 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:py-7">
                  <span aria-hidden="true" className="pt-1 font-mono text-[12px] tracking-[0.08em] text-summit-cyan/80">{String(i + 1).padStart(2, '0')}</span>
                  <p className="max-w-[62ch] text-[17px] leading-[1.65] text-[color:var(--on-dark-body)]">{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="service-faq-heading" className="border-t border-white/[0.06] bg-[#070D1A] py-[var(--section-y)]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <p className="t-eyebrow text-[color:var(--on-dark-muted)]">FAQ</p>
            <h2 id="service-faq-heading" className="t-h2 mt-3 text-white">Straight answers.</h2>
            <dl className={`mt-8 grid gap-4 ${service.faqs.length === 1 ? 'max-w-[760px]' : service.faqs.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
              {service.faqs.map((f) => (
                <div key={f.question} className="rounded-[20px] border border-white/[0.08] bg-[#101C33] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <dt className="t-h3 text-white">{f.question}</dt>
                  <dd className="mt-3 text-[15.5px] leading-relaxed text-[color:var(--on-dark-body)]">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="service-more-heading" className="border-t border-white/[0.06] bg-[#0B1426] py-[var(--section-y)]">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
            <p className="t-eyebrow text-[color:var(--on-dark-muted)]">One system</p>
            <h2 id="service-more-heading" className="t-h2 mt-3 text-white">More from Summit Voice AI</h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    to={`/services/${r.slug}`}
                    className="card-dark group flex h-full flex-col p-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-cyan"
                  >
                    <span className="t-h3 text-white">{r.title}</span>
                    <span className="mt-2 block text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{r.short}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-summit-cyan">
                      See how
                      <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-[13.5px] text-[color:var(--on-dark-muted)]">
              {COMPANY.divisionLine}, {COMPANY.address.line}. Serving contractors nationwide, with Maryland, DC and Baltimore local coverage.
            </p>
          </div>
        </section>

        <PageCTA />
      </main>
    </>
  );
};

export default ServicePage;

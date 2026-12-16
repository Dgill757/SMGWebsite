import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Phone } from 'lucide-react';
import { SEO, getBreadcrumbSchema, getFAQSchema, getSystemsServiceSchema } from '@/lib/seo';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { SERVICES, getService } from '@/data/services';
import NotFound from '@/pages/NotFound';

const ServicePage: React.FC = () => {
  const { slug } = useParams();
  const service = getService(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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
      <main id="main">
        <section className="bg-summit-midnight pb-16 pt-[120px] text-white sm:pb-20 sm:pt-[144px]">
          <div className="mx-auto max-w-[1000px] px-5">
            <nav aria-label="Breadcrumb" className="text-sm text-white/60">
              <Link to="/" className="hover:text-white">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link to="/#what-we-build" className="hover:text-white">Services</Link>
            </nav>
            <p className="mt-6 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">{service.division}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{service.title}</h1>
            <p className="mt-5 max-w-[720px] text-lg leading-relaxed text-white/80">{service.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BOOKING_LINKS.book} className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-7 py-4 font-display text-base font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Book a 30 minute call
              </a>
              <a href={COMPANY.phoneHref} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-summit-cyan px-7 py-[14px] font-display text-base font-bold text-summit-cyan transition-colors hover:bg-summit-cyan hover:text-summit-midnight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                <Phone size={18} aria-hidden="true" />
                Hear it live: call {COMPANY.phone}
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 text-summit-ink sm:py-20">
          <div className="mx-auto grid max-w-[1000px] gap-10 px-5 md:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-5 text-[17px] leading-relaxed text-summit-ink">
              {service.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="rounded-2xl border border-summit-line bg-summit-platinum p-6">
              <h2 className="font-display text-lg font-bold">What is included</h2>
              <ul className="mt-4 space-y-3">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[15px] text-summit-ink">
                    <Check size={18} className="mt-0.5 shrink-0 text-summit-blue" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] text-summit-slate">Exactly what you get is written in your Order Form.</p>
            </div>
          </div>
        </section>

        <section className="bg-summit-platinum py-16 text-summit-ink sm:py-20">
          <div className="mx-auto max-w-[860px] px-5">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Questions</h2>
            <dl className="mt-6 space-y-3">
              {service.faqs.map((f) => (
                <div key={f.question} className="rounded-2xl border border-summit-line bg-white p-5">
                  <dt className="font-display text-base font-bold">{f.question}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-summit-slate">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-white py-16 text-summit-ink">
          <div className="mx-auto max-w-[1000px] px-5">
            <h2 className="font-display text-2xl font-extrabold">More from Summit Voice AI</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/services/${r.slug}`} className="block rounded-xl border border-summit-line p-4 transition-colors hover:border-summit-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-summit-blue">
                    <span className="font-display text-base font-bold">{r.title}</span>
                    <span className="mt-1 block text-sm text-summit-slate">{r.short}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-summit-slate">
              {COMPANY.divisionLine}, {COMPANY.address.line}. Serving contractors nationwide, with Maryland, DC and Baltimore local coverage.
            </p>
          </div>
        </section>
      </main>
    </>
  );
};

export default ServicePage;

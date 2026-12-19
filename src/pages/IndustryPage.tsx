import React, { use } from 'react';
import { useParams } from 'react-router-dom';
import { SEO, getBreadcrumbSchema, getFAQSchema } from '@/lib/seo';
import { CASE_STUDIES } from '@/data/proof';
import { ChevronDown } from 'lucide-react';

// The section bodies live in src/components/fx/IndustrySections.tsx (dark, tech-styled, same props and wording
// as the original components in src/components/industry, which stay in the repo untouched).
import {
  DarkProblems,
  LightSolution,
  DarkUseCases,
  DarkFAQ,
  DarkCta,
  DarkCost,
  DarkTestimonial,
  DarkCaseStudy,
  DarkStats,
} from '@/components/fx/IndustrySections';
import TechBackdrop from '@/components/fx/TechBackdrop';
import IndustryIntroCard from '@/components/industry/IndustryIntroCard';
import { getIndustryStats, getIndustryName } from '@/data/industryStats';
import { hasIndustry, loadIndustry, peekIndustry } from '@/data/industries';


// Helper component for the hero section: the industry icon inside slowly turning rings
const IconWithCircle = ({ icon }: { icon: React.ReactNode }) => (
  <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56" aria-hidden="true">
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" focusable="false">
      <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(120,165,255,0.25)" strokeWidth="1" />
      <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(0,217,245,0.22)" strokeWidth="1" />
      <g className="fx-emblem-ring" style={{ transformBox: 'view-box', transformOrigin: '50% 50%' }}>
        <circle cx="100" cy="100" r="84" fill="none" stroke="rgba(0,217,245,0.45)" strokeWidth="1.2" strokeDasharray="3 9" />
        <circle cx="184" cy="100" r="4" fill="#00D9F5" />
      </g>
      <g className="fx-emblem-ring rev" style={{ transformBox: 'view-box', transformOrigin: '50% 50%' }}>
        <circle cx="100" cy="30" r="3" fill="#3D8BFF" />
      </g>
    </svg>
    <div
      className="relative flex h-24 w-24 items-center justify-center rounded-full border border-summit-cyan/30 sm:h-28 sm:w-28"
      style={{ background: 'radial-gradient(circle at 50% 35%, rgba(0,217,245,0.22), rgba(0,102,255,0.10) 70%)', boxShadow: '0 0 40px rgba(0,217,245,0.18)' }}
    >
      <div style={{ color: '#00D9F5' }}>{icon}</div>
    </div>
  </div>
);

/** Titles in the data carry legacy markup. Render plain text and split the lead from the tail in real JSX. */
const plainTitle = (t: string) => t.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const IndustryPage = () => {
  const { industrySlug } = useParams<{ industrySlug: string }>();
  // Each industry's copy is its own file (src/data/industries). The route preloader fetches it alongside this page's
  // code, so it is normally in memory already; if not, the page waits on it under the route's Suspense fallback.
  const known = !!industrySlug && hasIndustry(industrySlug);
  const industry = known ? peekIndustry(industrySlug) ?? use(loadIndustry(industrySlug)!) : undefined;

  // If the industry does not exist, show a not found message that search engines will not index
  if (!industrySlug || !industry) {
    return (
      <>
        <SEO title="Industry not found | Summit Voice AI" description="We could not find that industry." noIndex />
        <main id="main" className="pt-28 pb-20 container mx-auto px-4 text-center">
          <h1 className="heading-lg mb-4">Industry Not Found</h1>
          <p className="mb-8">We couldn't find the industry you're looking for.</p>
          <a href="/industries" className="btn-primary inline-flex">
            View All Industries
          </a>
        </main>
      </>
    );
  }

  const statsData = getIndustryStats(industrySlug);
  const industryName = industrySlug === 'roofing' ? 'Roofing' : getIndustryName(industrySlug);
  const titleText = plainTitle(industry.title);
  const [titleLead, titleTail] = titleText.split(': ');
  const caseStudy = industry.testimonial ? undefined : CASE_STUDIES.find((c) => c.id === 'teo-roofing');

  const scrollToCalculator = () => {
    const calculatorElement = document.getElementById('roi-calculator');
    if (calculatorElement) {
      calculatorElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: titleText,
    description: industry.metaDescription,
    provider: { '@type': 'Organization', name: 'Summit Voice AI, a division of Summit Systems' },
  };

  return (
    <>
      <SEO
        title={industry.metaTitle}
        description={industry.metaDescription}
        canonical={`/industries/${industrySlug}`}
        schema={[
          serviceSchema,
          getFAQSchema(industry.faqs.map((f) => ({ question: f.question, answer: f.answer }))),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Industries', path: '/industries' },
            { name: industryName, path: `/industries/${industrySlug}` },
          ]),
        ]}
      />

      <main id="main">
      {/* Hero Section */}
      <section aria-labelledby="industry-hero-heading" className="relative isolate overflow-hidden bg-[#070D1A] pb-[var(--section-y)] pt-28 text-white lg:pt-32">
        <TechBackdrop variant="grid" />
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-center gap-10 lg:flex-row">
              <div className="space-y-6 lg:w-2/3">
                <p className="t-eyebrow text-[color:var(--on-dark-muted)]">Built for {industryName.toLowerCase()}</p>

                <h1 id="industry-hero-heading" className="t-h1 !max-w-[24ch] text-white max-[359px]:!text-[1.625rem]">
                  {titleTail ? (
                    <>
                      {titleLead}: <span className="t-dim">{titleTail}</span>
                    </>
                  ) : (
                    titleText
                  )}
                </h1>

                <p className="t-lede text-[#C2CCDD]">
                  {industry.subheading}
                </p>

                <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:flex-wrap sm:gap-4">
                  <a href="/book" className="btn-1">
                    Book a 30 minute call
                  </a>
                  <button onClick={scrollToCalculator} className="btn-2">
                    Do the math
                  </button>
                </div>
              </div>

              <div className="flex justify-center lg:w-1/3">
                <IconWithCircle icon={industry.icon} />
              </div>
            </div>

            <IndustryIntroCard
              description={industry.description}
              icon={industry.icon}
            />

            <div className="mt-10 flex justify-center">
              <button
                onClick={() => {
                  const problemsSection = document.getElementById('problems-section');
                  if (problemsSection) {
                    problemsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="flex min-h-[44px] items-center gap-2 px-3 text-white/70 transition-colors hover:text-white"
              >
                Learn more <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {statsData && (
        <DarkStats
          stats={statsData.stats}
          industryName={industryName}
          keywords={statsData.keywords}
        />
      )}

      {/* Main Content */}
      <div id="problems-section">
        <DarkProblems
          problems={industry.problems}
          industryName={industryName}
        />
      </div>

      <div id="roi-calculator">
        <LightSolution
          benefits={industry.benefits}
          comparisons={industry.comparisons}
        />
      </div>

      {industry.costs && <DarkCost costs={industry.costs} />}

      <DarkUseCases useCases={industry.useCases} />

      {industry.testimonial && <DarkTestimonial {...industry.testimonial} />}

      {caseStudy && <DarkCaseStudy caseStudy={caseStudy} />}

      <DarkFAQ
        faqs={industry.faqs}
        industryName={industryName}
      />

      <DarkCta
        heading="Find out where you are losing calls."
        subheading={`We look at how your ${industryName} calls and leads are handled today and tell you what we would fix first.`}
        buttonText="Book a 30 minute call"
      />
      </main>
    </>
  );
};

export default IndustryPage;

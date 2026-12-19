import React from 'react';
import { CheckCircle, XCircle, Check, Phone, Star } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import Band from './Band';
import { useSeen } from '@/components/layout/useSeen';

/**
 * Dark, tech-styled versions of the industry page sections.
 * Same props, same wording and same data as the original components in src/components/industry.
 * Only the surfaces, colours and layout changed.
 */

/* ------------------------------------------------------------------ shared */

interface HeadProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  id: string;
  light?: boolean;
  align?: 'left' | 'center';
}

const Head: React.FC<HeadProps> = ({ eyebrow, title, lede, id, light = false, align = 'center' }) => (
  <header className={align === 'center' ? 'mx-auto max-w-[760px] text-center' : 'max-w-[560px]'}>
    <p className={`t-eyebrow ${light ? 'text-[#1539E8]' : 'text-[color:var(--on-dark-muted)]'}`}>{eyebrow}</p>
    <h2
      id={id}
      className={`t-h2 mt-3 !max-w-none ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-summit-ink' : 'text-white'}`}
    >
      {title}
    </h2>
    {lede && (
      <p className={`t-lede mt-5 ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-summit-slate' : 'text-[#C2CCDD]'}`}>{lede}</p>
    )}
  </header>
);

const accordionTrigger =
  'py-5 text-left text-[17px] font-display font-bold leading-snug text-white hover:no-underline sm:text-lg [&>svg]:text-summit-cyan';

/* ------------------------------------------------------------------ stats */

export type StatItem = { metric: string; value: string; source: string; benefit: string };

export const DarkStats: React.FC<{ stats: StatItem[]; industryName: string; keywords: string[] }> = ({ stats, industryName, keywords }) => (
  <Band tone="midnight" fx="dots" labelledBy="ind-stats-h">
    <Head
      id="ind-stats-h"
      eyebrow="By the numbers"
      title={<>Industry stats <span className="t-dim">and proof</span></>}
      lede={
        <>
          See why businesses choose <span className="font-semibold text-white">Summit Voice AI</span> for their {industryName.toLowerCase()} voice assistant solution
        </>
      }
    />
    <div className="mt-[var(--header-gap)] grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {stats.map((stat, index) => (
        <div
          key={index}
          style={{ animationDelay: `${index * 0.1}s` }}
          className="ind-rise card-dark relative flex flex-col overflow-hidden p-6"
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-summit-cyan/60 to-transparent" aria-hidden="true" />
          <h3 className="font-display text-base font-bold text-white">{stat.metric}</h3>
          <div className="mt-2 font-display text-[clamp(1.5rem,1.25rem+0.9vw,2rem)] font-extrabold leading-[1.1] tracking-tight text-summit-cyan">{stat.value}</div>
          <p className="t-body mt-3 text-[#C2CCDD]">{stat.benefit}</p>
          <div className="t-small mt-auto pt-4 font-mono text-[#8A97AD]">Source: {stat.source}</div>
        </div>
      ))}
    </div>
    <div className="t-small mx-auto mt-10 max-w-[900px] text-center text-[#8A97AD]">
      <p>{keywords.join(' • ')}</p>
    </div>
  </Band>
);

/* ------------------------------------------------------------------ problems */

interface Problem { title: string; description: string; statistic: string }

export const DarkProblems: React.FC<{ problems: Problem[]; industryName: string }> = ({ problems, industryName }) => (
  <Band tone="navy" fx="tracers" fxMirror fxIntensity="low" labelledBy="ind-problems-h">
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Head
          id="ind-problems-h"
          align="left"
          eyebrow="The problem"
          title={<>Challenges facing {industryName.toLowerCase()} <span className="t-dim">today</span></>}
          lede="These industry challenges cost businesses thousands in lost revenue and opportunities each year"
        />
      </div>
      <Accordion type="single" collapsible defaultValue="problem-0" className="w-full space-y-3">
        {problems.map((problem, index) => (
          <AccordionItem
            key={index}
            value={`problem-${index}`}
            className="rounded-2xl border border-white/10 bg-[#0B1426] px-5 transition-colors data-[state=open]:border-summit-cyan/40 sm:px-6"
          >
            <AccordionTrigger className={accordionTrigger}>
              <span className="flex items-center gap-4">
                <span className="font-mono text-[13px] font-semibold text-summit-cyan">{String(index + 1).padStart(2, '0')}</span>
                <span>{problem.title}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-base">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <p className="t-body text-[#C2CCDD] md:col-span-2">{problem.description}</p>
                <div className="flex flex-col items-center justify-center rounded-xl border border-summit-cyan/25 bg-white/[0.04] p-4 text-center">
                  <p className="font-display text-2xl font-extrabold leading-tight text-summit-cyan sm:text-3xl">{problem.statistic}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8A97AD]">Industry Impact</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </Band>
);

/* ------------------------------------------------------------------ solution */

interface Comparison { feature: string; traditional: boolean; voiceAI: boolean }

export const LightSolution: React.FC<{ benefits: string[]; comparisons: Comparison[] }> = ({ benefits, comparisons }) => (
  <Band tone="midnight" labelledBy="ind-solution-h">
    <Head
      id="ind-solution-h"
      eyebrow="The fix"
      title={
        <>
          The Summit Voice AI <span className="t-dim">solution</span>
        </>
      }
      lede="Transform your business with AI voice technology designed specifically for your industry"
    />

    <div className="mt-[var(--header-gap)] grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="card-dark p-6 hover:!translate-y-0 sm:p-8">
        <h3 className="t-h3 text-white">Key benefits</h3>
        <ul className="mt-6 space-y-4">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-1 text-summit-cyan">
                <CheckCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="t-body text-[#C2CCDD]">{benefit}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="card-dark p-6 hover:!translate-y-0 sm:p-8">
        <h3 className="t-h3 text-white">Feature comparison</h3>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/15 text-[12.5px] font-medium uppercase tracking-[0.06em] text-[#8A97AD]">
                <th scope="col" className="pb-3 pr-2">Feature</th>
                <th scope="col" className="px-3 pb-3 text-center">Traditional Approach</th>
                <th scope="col" className="px-3 pb-3 text-center text-summit-cyan">Summit Voice AI</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((item, index) => (
                <tr key={index} className="border-b border-white/[0.07]">
                  <td className="py-3.5 pr-2 text-[15px] font-medium text-[#DDE4F0]">{item.feature}</td>
                  <td className="px-3 py-3.5 text-center">
                    {item.traditional ? (
                      <CheckCircle className="inline h-5 w-5 text-[#8A97AD]" aria-label="Yes" />
                    ) : (
                      <XCircle className="inline h-5 w-5 text-[#5E6B82]" aria-label="No" />
                    )}
                  </td>
                  <td className="bg-summit-cyan/[0.06] px-3 py-3.5 text-center">
                    {item.voiceAI ? (
                      <CheckCircle className="inline h-5 w-5 text-summit-cyan" aria-label="Yes" />
                    ) : (
                      <XCircle className="inline h-5 w-5 text-[#5E6B82]" aria-label="No" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div className="relative mx-auto mt-6 max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#0B1426] p-8 text-center sm:mt-8">
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-summit-cyan/70 to-transparent" aria-hidden="true" />
      <h3 className="t-h3 mb-2 text-white">Do the math on your own phones</h3>
      <p className="mb-5 text-white/70">Move three sliders and see what your missed calls could be worth. It is arithmetic, not a promise.</p>
      <a href="/calculator" className="btn-1">Open the calculator</a>
    </div>
  </Band>
);

/* ------------------------------------------------------------------ cost comparison */

interface CostItem { title: string; human: string; ai: string; icon: React.ReactNode }
interface CostComparisonData {
  yearly: CostItem[];
  threeYear: { human: string; ai: string };
  fiveYear: { human: string; ai: string };
}

const num = (s: string) => parseInt(s.replace(/[^0-9]/g, '')) || 0;
const total = (items: CostItem[], type: 'human' | 'ai') => items.reduce((acc, i) => acc + num(i[type]), 0).toLocaleString();
const savings = (human: string, ai: string) => (num(human) - num(ai)).toLocaleString();

const Bar: React.FC<{ label: string; value: number; ai?: boolean }> = ({ label, value, ai = false }) => {
  const pct = Math.min((value / 300000) * 100, 100) / 100;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-[#C2CCDD]">{label}</span>
        <span className={`font-mono font-semibold ${ai ? 'text-summit-cyan' : 'text-white'}`}>${value.toLocaleString()}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/[0.08]">
        <div
          className={`fx-bar h-full w-full origin-left rounded-full ${ai ? 'bg-gradient-to-r from-summit-blue to-summit-cyan' : 'bg-[#5B6B85]'}`}
          style={{ ['--w' as string]: pct }}
        />
      </div>
    </div>
  );
};

export const DarkCost: React.FC<{ costs: CostComparisonData }> = ({ costs }) => (
  <Band tone="abyss" fx="grid" fxIntensity="low" labelledBy="ind-cost-h">
    <Head
      id="ind-cost-h"
      eyebrow="The math"
      title="Cost Comparison"
      lede="See how much you can save with Summit Voice AI compared to traditional staffing"
    />
    <div className="mt-[var(--header-gap)] grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
      <div className="card-dark p-6 pb-8">
        <h3 className="text-center font-display text-lg font-bold text-white">1-Year Costs</h3>
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-3 border-b border-white/10 pb-2 text-[13px] font-semibold text-[#8A97AD]">
            <div>Item</div>
            <div className="text-center">Human Staff</div>
            <div className="text-center">Voice AI</div>
          </div>
          {costs.yearly.map((item, index) => (
            <div key={index} className="grid grid-cols-3 items-center text-sm">
              <div className="flex items-center gap-2 text-white">
                <span className="text-summit-cyan">{item.icon}</span>
                <span>{item.title}</span>
              </div>
              <div className="text-center font-mono text-[#C2CCDD]">{item.human}</div>
              <div className="text-center font-mono font-semibold text-summit-cyan">{item.ai}</div>
            </div>
          ))}
          <div className="grid grid-cols-3 border-t border-white/10 pt-4 font-bold">
            <div className="text-white">Total</div>
            <div className="text-center font-mono text-white">${total(costs.yearly, 'human')}</div>
            <div className="text-center font-mono text-summit-cyan">${total(costs.yearly, 'ai')}</div>
          </div>
        </div>
      </div>

      {([
        ['3-Year Projection', costs.threeYear, 'Estimated 3-Year Savings:'],
        ['5-Year Projection', costs.fiveYear, 'Estimated 5-Year Savings:'],
      ] as const).map(([title, c, label]) => (
        <div key={title} className="card-dark flex flex-col p-6 pb-8">
          <h3 className="text-center font-display text-lg font-bold text-white">{title}</h3>
          <div className="mt-6 space-y-6">
            <Bar label="Human Staff" value={num(c.human)} />
            <Bar label="Summit Voice AI" value={num(c.ai)} ai />
          </div>
          <div className="mt-auto pt-8 text-center">
            <p className="font-semibold text-[#C2CCDD]">{label}</p>
            <p className="t-stat mt-3 !text-[2rem] text-summit-cyan">${savings(c.human, c.ai)}</p>
          </div>
        </div>
      ))}
    </div>
  </Band>
);

/* ------------------------------------------------------------------ use cases */

interface UseCaseStep { type: 'ai' | 'human'; text: string }
interface UseCase { title: string; description: string; steps: UseCaseStep[]; outcome: string }

/* The messages rise in one after another the first time the conversation scrolls into view. Plain CSS (see
   .ind-steps in index.css): the animation library this used to pull in was 100 KB of code for two fades. */
const ConversationFlow: React.FC<{ useCase: UseCase }> = ({ useCase }) => {
  const [stepsRef, seen] = useSeen<HTMLDivElement>(0.1);
  return (
  <div className="card-dark overflow-hidden">
    <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3">
      <span className="flex gap-1.5" aria-hidden="true">
        <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <i className="h-2.5 w-2.5 rounded-full bg-summit-cyan" />
      </span>
      <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#C2CCDD]">Conversation Flow</span>
    </div>
    <div ref={stepsRef} data-seen={seen} className="ind-steps space-y-4 p-5 sm:p-6">
      {useCase.steps.map((step, idx) => (
        <div
          key={idx}
          style={{ transitionDelay: `${idx * 0.12}s` }}
          className={`ind-step flex gap-3 ${step.type === 'ai' ? 'justify-start' : 'justify-end'}`}
        >
          <div
            className={`max-w-[88%] rounded-xl p-3.5 sm:max-w-[80%] ${step.type === 'ai' ? 'rounded-bl-none text-white' : 'rounded-br-none border border-white/10 text-white'}`}
            style={{ background: step.type === 'ai' ? 'linear-gradient(135deg, #0066FF, #1539E8)' : '#1B2A47' }}
          >
            <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.1em] text-white/75">{step.type === 'ai' ? 'VoiceAI Assistant' : 'Customer'}</div>
            <p className="text-[15px] font-medium leading-snug">{step.text}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

const UseCaseInfo: React.FC<{ useCase: UseCase }> = ({ useCase }) => (
  <div>
    <h3 className="t-h3 text-white">{useCase.title}</h3>
    <p className="t-body mt-3 text-[#C2CCDD]">{useCase.description}</p>
    <div className="mt-6 rounded-xl border border-summit-cyan/25 bg-white/[0.04] p-5">
      <div className="mb-2 flex items-center gap-2 text-summit-cyan">
        <Check size={18} aria-hidden="true" />
        <h4 className="font-display font-bold text-white">Outcome</h4>
      </div>
      <p className="t-body text-[#C2CCDD]">{useCase.outcome}</p>
    </div>
  </div>
);

export const DarkUseCases: React.FC<{ useCases: UseCase[] }> = ({ useCases }) => (
  <Band tone="midnight" fx="orbits" labelledBy="ind-usecases-h">
    <Head
      id="ind-usecases-h"
      eyebrow="In action"
      title="Real-world use cases"
      lede="See how our AI voice assistant handles real scenarios in your industry"
    />
    <div className="mt-[var(--header-gap)] space-y-14 lg:space-y-16">
      {useCases.map((useCase, index) => (
        <div key={index} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {index % 2 === 0 ? (
            <>
              <ConversationFlow useCase={useCase} />
              <UseCaseInfo useCase={useCase} />
            </>
          ) : (
            <>
              <UseCaseInfo useCase={useCase} />
              <ConversationFlow useCase={useCase} />
            </>
          )}
        </div>
      ))}
    </div>
  </Band>
);

/* ------------------------------------------------------------------ testimonial (industries with a quote) */

interface TestimonialProps {
  name: string;
  role: string;
  companyName: string;
  quote: string;
  image: string;
  metrics: { label: string; value: string }[];
}

export const DarkTestimonial: React.FC<TestimonialProps> = ({ name, role, companyName, quote, image, metrics }) => (
  <Band tone="navy" fx="radar" fxIntensity="low" labelledBy="ind-success-h">
    <Head id="ind-success-h" eyebrow="Proof" title="Success story" />
    <div className="card-dark mx-auto mt-[var(--header-gap)] max-w-5xl overflow-hidden !transform-none">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[300px] lg:min-h-[400px]" style={{ background: 'linear-gradient(135deg, #0066FF, #1539E8)' }}>
          <div
            className="absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 1.6px)', backgroundSize: '20px 20px' }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
            <div className="mb-4 h-24 w-24 overflow-hidden rounded-full border-4 border-white/30">
              <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <h3 className="text-xl font-bold">{name}</h3>
            <p className="text-white/85">{role}</p>
            <p className="mt-1 font-bold">{companyName}</p>
            <div className="mt-2 flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current text-yellow-300" aria-hidden="true" />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-12">
          <div>
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="mb-5 text-summit-cyan opacity-60">
              <path d="M10 34c-3-3-4-6-4-10 0-8 5-14 12-16l2 4c-4 2-6 5-6 8h6v14H10zm20 0c-3-3-4-6-4-10 0-8 5-14 12-16l2 4c-4 2-6 5-6 8h6v14H30z" fill="currentColor" />
            </svg>
            <p className="text-lg leading-relaxed text-white">"{quote}"</p>
          </div>
          <div>
            <h4 className="mb-4 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8A97AD]">Results Achieved</h4>
            <div className="grid grid-cols-3 gap-3">
              {metrics.map((metric, index) => (
                <div key={index} className="rounded-lg border border-white/10 bg-white/[0.04] p-3 text-center">
                  <p className="font-display text-xl font-extrabold text-summit-cyan lg:text-2xl">{metric.value}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#C2CCDD]">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </Band>
);

/* ------------------------------------------------------------------ case study (roofing) */

interface CaseStudyData {
  company: string;
  summary: string;
  metrics: { value: string; label: string }[];
  quote?: string;
  quoteBy?: string;
}

export const DarkCaseStudy: React.FC<{ caseStudy: CaseStudyData }> = ({ caseStudy }) => (
  <Band tone="navy" fx="radar" fxMirror fxIntensity="low" labelledBy="ind-case-h">
    <Head id="ind-case-h" eyebrow="Proof" title={<>Success story: <span className="t-dim">{caseStudy.company}</span></>} lede={caseStudy.summary} />
    <dl className="mx-auto mt-[var(--header-gap)] grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {caseStudy.metrics.map((m) => (
        <div key={m.label} className="card-dark relative overflow-hidden p-5 text-center">
          <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-summit-cyan/60 to-transparent" aria-hidden="true" />
          <dd className="t-stat text-summit-cyan !text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)]">{m.value}</dd>
          <dt className="t-small mt-2 text-[#C2CCDD]">{m.label}</dt>
        </div>
      ))}
    </dl>
    {caseStudy.quote && (
      <figure className="mx-auto mt-10 max-w-3xl text-center">
        <blockquote className="font-display text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] font-semibold italic leading-snug text-white">"{caseStudy.quote}"</blockquote>
        {caseStudy.quoteBy && <figcaption className="mt-4 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] text-summit-cyan">{caseStudy.quoteBy}</figcaption>}
      </figure>
    )}
  </Band>
);

/* ------------------------------------------------------------------ faq */

export const DarkFAQ: React.FC<{ faqs: { question: string; answer: string }[]; industryName: string }> = ({ faqs, industryName }) => (
  <Band tone="midnight" fx="dots" fxIntensity="low" fxMirror labelledBy="ind-faq-h">
    <Head
      id="ind-faq-h"
      eyebrow="Questions"
      title="Frequently asked questions"
      lede={<>Common questions about Summit Voice AI for {industryName}</>}
    />
    <div className="mx-auto mt-[var(--header-gap)] max-w-3xl">
      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`faq-${index}`}
            className="rounded-2xl border border-white/10 bg-[#101C33] px-5 transition-colors data-[state=open]:border-summit-cyan/40 sm:px-6"
          >
            <AccordionTrigger className={accordionTrigger}>{faq.question}</AccordionTrigger>
            <AccordionContent className="t-body pb-5 text-[#C2CCDD]">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </Band>
);

/* ------------------------------------------------------------------ cta */

export const DarkCta: React.FC<{ heading: string; subheading: string; buttonText: string }> = ({ heading, subheading, buttonText }) => (
  <Band tone="abyss" fx="tracers" labelledBy="ind-cta-h" className="!py-[calc(var(--section-y)*1.1)]">
    <div className="mx-auto max-w-3xl text-center">
      <h2 id="ind-cta-h" className="t-h2 mx-auto !max-w-none text-white">{heading}</h2>
      <p className="t-lede mx-auto mt-4 text-[#C2CCDD]">{subheading}</p>
      <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <a href={BOOKING_LINKS.book} className="btn-1">{buttonText}</a>
        <a href={COMPANY.phoneHref} className="btn-2">
          <Phone size={18} aria-hidden="true" />
          Hear it live: call {COMPANY.phone}
        </a>
      </div>
    </div>
  </Band>
);

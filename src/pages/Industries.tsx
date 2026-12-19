import React from 'react';
import { Wrench, Home, Building2, Scale, Car, Calculator, Scissors, Headphones, HardHat, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import { Section, SectionHeader, PageCTA } from '@/components/layout/Section';

const industries = [
  {
    icon: <HardHat className="w-6 h-6" />,
    title: "AI Voice Assistant for Roofing Contractors",
    description: "Where we started. Every call answered while you are on the roof, every inspection booked, every estimate followed up. About 48% of calls to home service businesses are not answered by a person (Invoca, 2026), and at a $9,500 average job that is real money.",
    link: "/industries/roofing"
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "AI Voice Assistant for Home Services",
    description: "Our AI receptionist for home services (plumbing, HVAC, roofing, remodeling) captures every call, qualifies leads, and books jobs 24/7, never miss another opportunity.",
    link: "/industries/home-services"
  },
  {
    icon: <Home className="w-6 h-6" />,
    title: "AI Voice Assistant for Real Estate Agents",
    description: "Voice AI for real estate lead capture handles potential buyer and seller inquiries 24/7, qualifying leads and scheduling showings even when you're with clients.",
    link: "/industries/real-estate"
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "AI Voice Assistant for Healthcare Practices",
    description: "No more IVR, 24/7 human-like patient support answers questions, schedules appointments, and handles routine inquiries without frustrating phone trees.",
    link: "/industries/healthcare"
  },
  {
    icon: <Scale className="w-6 h-6" />,
    title: "AI Voice Assistant for Legal & Law Firms",
    description: "Voice AI receptionist for law firms ensures intake calls are handled perfectly, screening potential clients and scheduling consultations while you focus on billable hours.",
    link: "/industries/legal"
  },
  {
    icon: <Car className="w-6 h-6" />,
    title: "AI Voice Assistant for Automotive",
    description: "Voice AI call assistant for repair shops & dealerships makes appointment scheduling seamless, handles common questions, and ensures no service opportunity is missed.",
    link: "/industries/automotive"
  },
  {
    icon: <Calculator className="w-6 h-6" />,
    title: "AI Voice Assistant for Professional Services",
    description: "CPAs and consultants leverage our voice AI to manage client inquiries during tax season and beyond, ensuring every potential engagement is properly handled.",
    link: "/industries/professional-services"
  },
  {
    icon: <Scissors className="w-6 h-6" />,
    title: "AI Voice Assistant for Landscaping & Outdoor Services",
    description: "Capture seasonal business opportunities even when you're on job sites with our dedicated voice AI for landscaping and outdoor service providers.",
    link: "/industries/landscaping"
  },
  {
    icon: <Headphones className="w-6 h-6" />,
    title: "AI Voice Assistant for Customer Service & Call Centers",
    description: "Augment your call center operations with AI voice assistants that handle routine inquiries, reducing wait times and allowing your agents to focus on complex issues.",
    link: "/industries/customer-service"
  }
];

const Industries = () => {
  const industriesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": industries.map((industry, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": industry.title,
        "description": industry.description,
        "url": `https://www.summitvoiceai.com${industry.link}`
      }
    }))
  };

  const [lead, ...rest] = industries;

  return (
    <>
      <SEO
        title="Who We Serve | Summit Voice AI, a division of Summit Systems"
        description="Summit Voice AI starts with roofing and home service companies. The same missed call and slow follow-up problem shows up in other businesses that run on inbound calls."
        keywords={[
          "industry-specific AI voice assistant",
          "voice AI for roofing contractors",
          "voice AI for home services",
          "healthcare AI receptionist",
          "legal voice assistant",
          "real estate AI voice assistant",
          "automotive AI receptionist",
          "voice AI for professional services",
          "landscaping business AI assistant",
          "industry voice solutions"
        ]}
        canonical="/industries"
        schema={[industriesSchema, getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }])]}
      />

      <main id="main">
        <PageHero
          eyebrow="Who we serve"
          title="Built first for roofers. Useful wherever the phone is the business."
          lede="We started with roofing. The same problem shows up in every business that lives on inbound calls: missed calls, slow follow-up and leads that go cold. Pick your trade to see how we would set it up."
        />

        <Section tone="dark" labelledBy="industries-grid-heading" className="!bg-[#070D1A] border-t border-white/[0.06]">
          <SectionHeader tone="dark" eyebrow="Pick your trade" id="industries-grid-heading" title="Start with the one that sounds like you." />

          <Link
            to={lead.link}
            className="group relative mt-8 flex flex-col gap-4 overflow-hidden rounded-3xl border border-white/[0.08] border-t-summit-cyan/60 bg-[#101C33] p-7 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_48px_-28px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:gap-8 sm:p-9"
          >
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-summit-blue/30 blur-3xl" />
            <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">{lead.icon}</span>
            <div className="relative">
              <p className="t-eyebrow text-summit-cyan">Where we started</p>
              <h2 className="t-h3 mt-2 text-white sm:!text-[26px]">{lead.title}</h2>
              <p className="mt-2 max-w-[640px] text-[16px] leading-relaxed text-[color:var(--on-dark-body)]">{lead.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-display text-[15px] font-medium text-summit-cyan">
                See how it works for roofers <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((industry) => (
              <li key={industry.link}>
                <Link
                  to={industry.link}
                  className="card-dark group flex h-full flex-col p-6"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-summit-cyan/20 bg-summit-cyan/10 text-summit-cyan">{industry.icon}</span>
                  <h3 className="t-h3 mt-4 text-white">{industry.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{industry.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-display text-[14px] font-medium text-summit-cyan">
                    Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <PageCTA />
      </main>
    </>
  );
};

export default Industries;

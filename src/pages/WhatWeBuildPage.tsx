import React from 'react';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import { PageCTA } from '@/components/layout/Section';
import WhatWeBuild from '@/components/home/WhatWeBuild';
import UseCases from '@/components/UseCases';

const WhatWeBuildPage: React.FC = () => (
  <>
    <SEO
      title="What We Build | Voice AI, Automation, CRM, SEO and Websites | Summit Voice AI"
      description="Voice AI receptionist, AI automations, CRM and follow-up, SEO, smart websites, review automation and estimating software for roofers and home service companies."
      canonical="/what-we-build"
      schema={[getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'What we build', path: '/what-we-build' }])]}
    />
    <main id="main">
      <PageHero
        eyebrow="What we build"
        title="One system for every leak between the ring and the paycheck."
        lede="Each piece closes a specific leak: calls, follow-up, estimates, reviews and cash collected. Start with the one that costs you the most."
      />
      <WhatWeBuild />
      <div className="bg-summit-platinum text-summit-ink" id="use-cases-wrap">
        <UseCases />
      </div>
      <PageCTA />
    </main>
  </>
);

export default WhatWeBuildPage;

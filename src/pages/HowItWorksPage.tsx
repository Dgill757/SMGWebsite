import React from 'react';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import { PageCTA } from '@/components/layout/Section';
import HomeAlertBar from '@/components/home/HomeAlertBar';
import RevenueSection from '@/components/RevenueSection';
import HowItWorks from '@/components/HowItWorks';
import HowAvaWorks from '@/components/HowAvaWorks';
import { IntegrationMarquee } from '@/components/IntegrationMarquee';

const HowItWorksPage: React.FC = () => (
  <>
    <SEO
      title="How It Works | Audit, Build, Optimize | Summit Voice AI"
      description="How Summit Voice AI works: we audit your calls and leads for revenue leaks, build the system that closes them, then keep optimizing. Remote setup, live in 48 to 72 hours."
      canonical="/how-it-works"
      schema={[getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'How it works', path: '/how-it-works' }])]}
    />
    <main id="main">
      <PageHero
        eyebrow="How it works"
        title="Audit the leaks. Build the system. Keep it climbing."
        lede="We start by finding where jobs drop out of your business, then build the voice AI receptionist and follow-up that closes each leak. Setup is remote. Most clients are live in 48 to 72 hours."
      />
      <HomeAlertBar />
      <div className="bg-white text-summit-ink" id="features">
        <RevenueSection />
      </div>
      <HowItWorks />
      <div className="bg-white" id="integrations">
        <IntegrationMarquee />
      </div>
      <div className="bg-summit-midnight text-white" id="how-ava-works">
        <HowAvaWorks />
      </div>
      <PageCTA />
    </main>
  </>
);

export default HowItWorksPage;

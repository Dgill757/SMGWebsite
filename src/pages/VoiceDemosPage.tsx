import React from 'react';
import { SEO, getBreadcrumbSchema } from '@/lib/seo';
import PageHero from '@/components/layout/PageHero';
import { PageCTA } from '@/components/layout/Section';
import Widget from '@/components/Widget';
import DemoCallsSection from '@/components/DemoCallsSection';

const VoiceDemosPage: React.FC = () => (
  <>
    <SEO
      title="Hear It Live | Voice AI Demo Calls | Summit Voice AI"
      description="Talk to the voice AI receptionist yourself or listen to real demo calls. Call (240) 474-0668 or start a browser call and hear how every call gets answered and booked."
      canonical="/voice-demos"
      schema={[getBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Voice demos', path: '/voice-demos' }])]}
    />
    <main id="main">
      <PageHero
        eyebrow="Voice demos"
        title="Hear it before you decide anything."
        lede="Call the demo line, start a browser call, or listen to recorded calls. It takes a minute and it is the fastest way to know if it sounds right for your company."
      />
      <Widget />
      <div className="bg-white text-summit-ink">
        <DemoCallsSection />
      </div>
      <PageCTA />
    </main>
  </>
);

export default VoiceDemosPage;

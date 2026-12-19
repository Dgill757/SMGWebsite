import React from 'react';
import '@/components/layout/motion.css';

const integrations = [
  { name: 'ServiceTitan', logo: '/logos/service-titan-logo-cropped.png' },
  { name: 'Jobber', logo: '/logos/jobber-logo-cropped.png' },
  { name: 'HubSpot', logo: '/logos/hubspot-logo-cropped.png' },
  { name: 'GoHighLevel', logo: '/logos/GHL-logo-cropped.png' },
  { name: 'Zapier', logo: '/logos/zapier-logo-cropped.png' },
  { name: 'Make', logo: '/logos/make.come-logo-cropped.png' },
  { name: 'Google Calendar', logo: '/logos/google-calendar-logo-cropped.png' },
  { name: 'Twilio', logo: '/logos/twilio-logo-cropped.png' },
  { name: 'Salesforce', logo: '/logos/salesforce-logo-cropped.png' },
  { name: 'Outlook', logo: '/logos/outlook-logo-cropped.png' },
  { name: 'Slack', logo: '/logos/slack-logo-cropped.png' },
  { name: 'AccuLynx', logo: '/logos/Acculynx-logo-cropped.png' },
  { name: 'Roof Link', logo: '/logos/roof-link-logo-cropped.png' },
  { name: 'Housecall Pro', logo: '/logos/housecall-logo-cropped.png' },
];

const COPIES = 3;
const items = Array.from({ length: COPIES }, () => integrations).flat();

export function IntegrationMarquee() {
  return (
    <section id="integrations" aria-labelledby="integrations-label" className="relative scroll-mt-20 overflow-hidden border-y border-white/[0.08] bg-[#101C33] py-8">
      <p id="integrations-label" className="t-eyebrow flex justify-center px-5 text-center text-[color:var(--on-dark-muted)]">
        Integrates With Tools You Already Use
      </p>
      <div
        className="sv-marquee-wrap mt-5 overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]"
      >
        <div role="list" aria-label="Supported integrations" className="sv-marquee flex w-max [--sv-copies:3] [--sv-dur:38s]">
          {items.map((item, i) => (
            <div
              key={i}
              role="listitem"
              aria-hidden={i >= integrations.length || undefined}
              className="mx-1.5 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.06] px-[18px] py-2"
            >
              <img
                src={item.logo}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className="block h-6 w-6 rounded-md bg-white object-contain p-[3px]"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="text-[13px] font-medium text-[#DDE4F0]">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

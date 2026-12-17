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
    <section id="integrations" aria-labelledby="integrations-label" className="relative scroll-mt-20 overflow-hidden border-y border-summit-line bg-white py-8">
      <p id="integrations-label" className="px-5 text-center font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-blue">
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
              className="mx-1.5 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-summit-line bg-white px-[18px] py-2"
            >
              <img
                src={item.logo}
                alt=""
                width={20}
                height={20}
                loading="lazy"
                className="block h-5 w-5 rounded-[3px] object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="text-[13px] font-semibold text-summit-ink/85">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

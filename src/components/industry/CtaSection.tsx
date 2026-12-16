import React from 'react';
import { Phone } from 'lucide-react';
import { COMPANY, BOOKING_LINKS } from '@/data/company';

interface CtaSectionProps {
  heading?: string;
  subheading?: string;
  buttonText?: string;
}

const CtaSection = ({
  heading = 'Find out where you are losing calls.',
  subheading = 'Book a 30 minute call. We look at how your calls and leads are handled today and tell you what we would fix first.',
  buttonText = 'Book a 30 minute call',
}: CtaSectionProps) => {
  return (
    <section className="bg-summit-midnight py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{heading}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{subheading}</p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={BOOKING_LINKS.book}
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-summit-blue px-6 text-base font-semibold text-white transition-colors hover:bg-[#0058dd]"
          >
            {buttonText}
          </a>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-summit-cyan px-6 text-base font-semibold text-summit-cyan transition-colors hover:bg-summit-cyan/10"
          >
            <Phone size={18} aria-hidden="true" />
            Hear it live: call {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;

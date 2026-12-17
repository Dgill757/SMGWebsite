import React from 'react';
import { Phone } from 'lucide-react';
import { BOOKING_LINKS, COMPANY } from '@/data/company';

/** Phone-only bar so an owner on a roof can call or book with one thumb. */
const StickyMobileBar: React.FC = () => (
  <div
    className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-white/15 bg-summit-midnight/95 px-3 pt-2.5 backdrop-blur sm:hidden"
    style={{ paddingBottom: 'calc(10px + env(safe-area-inset-bottom))' }}
  >
    <a
      href={COMPANY.phoneHref}
      className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-summit-cyan font-display text-[15px] font-bold text-summit-midnight"
      aria-label={`Call now, ${COMPANY.phone}`}
    >
      <Phone size={17} aria-hidden="true" /> Call now
    </a>
    <a
      href={BOOKING_LINKS.book}
      className="flex h-12 flex-1 items-center justify-center rounded-lg bg-summit-blue font-display text-[15px] font-bold text-white"
    >
      Book a call
    </a>
  </div>
);

export default StickyMobileBar;

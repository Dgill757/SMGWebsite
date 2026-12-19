import React from 'react';
import { PhoneOff, DollarSign, UserMinus, FolderOpen, CalendarX, CircleHelp, Zap, CalendarCheck, Trophy, RefreshCw, Moon, Banknote } from 'lucide-react';
import { Section, SectionHeader, CTARow } from '@/components/layout/Section';

type IconType = React.ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;
interface Item { Icon: IconType; text: string }

const before: Item[] = [
  { Icon: PhoneOff, text: 'Calls go to voicemail after hours' },
  { Icon: DollarSign, text: 'Lose $3,000-$30,000+ per missed job while competitors answer' },
  { Icon: UserMinus, text: 'Customers call your competitor instead' },
  { Icon: FolderOpen, text: 'Manually log calls into your CRM' },
  { Icon: CalendarX, text: 'Zero coverage on weekends & holidays' },
  { Icon: CircleHelp, text: "No idea how many leads you're losing" },
];

const after: Item[] = [
  { Icon: Zap, text: 'Every call answered in under 1 second' },
  { Icon: CalendarCheck, text: 'Every lead captured and booked automatically' },
  { Icon: Trophy, text: 'You get the job before they even hang up' },
  { Icon: RefreshCw, text: 'Auto-syncs to ServiceTitan, HubSpot, GHL' },
  { Icon: Moon, text: '24/7/365 - Ava never sleeps or calls in sick' },
  { Icon: Banknote, text: 'Costs far less than the $180+/day a full-time receptionist does' },
];

interface Props {
  /** Render inside another band (tabs). No Section wrapper, no CTA. */
  embedded?: boolean;
}

export function AvaComparison({ embedded = false }: Props) {
  const body = (
    <>
      <SectionHeader
        tone="dark"
        align="center"
        eyebrow="The Difference Is Immediate"
        id="ava-comparison-heading"
        title={
          <>
            Your Roofing Business, <span className="t-dim">Before and After Ava</span>
          </>
        }
        lede="Teo Roofing booked 582 appointments in 12 months - that's $4.1M+ in revenue they would have left on the table. Now replicated across 42+ companies."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
        <div className="rounded-3xl border border-[#FF6B6B]/25 bg-[#FF6B6B]/[0.06] p-6 sm:p-8">
          <h3 className="t-eyebrow gap-2.5 text-[#FF9C9C] before:hidden">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]" />
            Without Ava
          </h3>
          <ul className="mt-5 flex flex-col gap-3">
            {before.map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <span className="mt-0.5 shrink-0 text-[#FF9C9C]">
                  <Icon size={18} strokeWidth={1.9} aria-hidden={true} />
                </span>
                <span className="text-[15px] leading-relaxed text-[color:var(--on-dark-body)]">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-summit-cyan/25 bg-summit-cyan/[0.06] p-6 sm:p-8">
          <h3 className="t-eyebrow gap-2.5 text-summit-cyan before:hidden">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-summit-cyan" />
            With Ava
          </h3>
          <ul className="mt-5 flex flex-col gap-3">
            {after.map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <span className="mt-0.5 shrink-0 text-summit-cyan">
                  <Icon size={18} strokeWidth={1.9} aria-hidden={true} />
                </span>
                <span className="text-[15px] leading-relaxed text-[#DDE4F0]">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return (
      <div id="ava-comparison" role="region" aria-labelledby="ava-comparison-heading" className="scroll-mt-[124px]">
        {body}
      </div>
    );
  }
  return (
    <Section id="ava-comparison" tone="dark" labelledBy="ava-comparison-heading">
      {body}
      <CTARow tone="dark" className="mt-10 flex justify-center lg:mt-12" />
    </Section>
  );
}

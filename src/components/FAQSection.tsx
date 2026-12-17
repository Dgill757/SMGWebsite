import React from 'react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BOOKING_LINKS, COMPANY, IMPLEMENTATION_GUARANTEE } from '@/data/company';
import TechBackdrop from '@/components/fx/TechBackdrop';

export const FAQS: { question: string; answer: string }[] = [
  {
    question: 'What does Summit Voice AI do?',
    answer:
      'Summit Voice AI, a division of Summit Systems, is a nationwide Voice AI and business systems builder. We audit your company for revenue leaks, then build the system that closes them: a voice AI receptionist, AI automations, CRM and follow-up, SEO, smart websites, review automation and estimating software. We serve roofers, home service companies and other industries across the United States.',
  },
  {
    question: 'What is a voice AI receptionist for contractors?',
    answer: `It is software that answers your business phone with a natural voice, asks the right questions and books the job on your calendar. It answers 100% of calls, 24/7, in under a second, so a call you cannot take on a roof does not go to the next roofer. Hear it yourself: call ${COMPANY.phone}.`,
  },
  {
    question: 'What is a revenue leak audit?',
    answer:
      'It is where we start. We look at how your calls, leads, estimates, CRM and reviews are handled today and show you where jobs drop out and what each leak is likely costing you. Then we tell you what we would fix first.',
  },
  {
    question: 'Will it sound like a robot to my customers?',
    answer: `Hear it yourself. Call ${COMPANY.phone}. We set it up around your company, your services and your booking rules. AI systems can make mistakes, and we fix issues we are told about.`,
  },
  {
    question: 'Does it work with my CRM and calendar?',
    answer:
      'We connect it to the CRM and calendar you already use, such as GoHighLevel, HubSpot, ServiceTitan, Jobber, Google Calendar and Outlook. Every integration is confirmed in writing before you sign, so you know what connects.',
  },
  {
    question: 'How long does setup take?',
    answer: `Setup is remote, so there is no on-site visit. Most clients are onboarded and live within 48 to 72 hours. We give you a go-live date before you start. ${IMPLEMENTATION_GUARANTEE}`,
  },
  {
    question: 'What does it cost?',
    answer:
      'It depends on what you need. Services and prices are written in a signed Order Form after a 30 minute call. Book a call to see what fits.',
  },
  {
    question: 'Do you guarantee results?',
    answer:
      'Except for any guarantee written in your Order Form, we do not guarantee any number of calls answered, leads, booked appointments, jobs, revenue, rankings or profit. A guarantee in your Order Form is the only guarantee and applies on the terms written there.',
  },
  {
    question: 'Do you only work with roofing companies?',
    answer:
      'Roofing is where we have the most experience, and it is the core of our client list. The same systems work for HVAC, plumbing, electrical, remodeling, pool, landscaping and other home service companies that live on inbound calls and estimates.',
  },
  {
    question: 'Where are you located and who do you serve?',
    answer: `We are based in Germantown and Frederick, Maryland (${COMPANY.address.line}) and serve the DC and Baltimore area plus contractors nationwide. Setup is remote, so location does not matter. Call ${COMPANY.phone}.`,
  },
  {
    question: 'What happens to my call data?',
    answer:
      'We use call recordings, transcripts and CRM data to run and improve your system. Details are in our Privacy Policy.',
  },
];

const FAQSection: React.FC = () => (
  <section
    id="faq"
    aria-labelledby="faq-heading"
    className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-summit-midnight py-[var(--section-y)] text-white"
  >
    <TechBackdrop variant="dots" intensity="low" />
    <div className="relative z-10 mx-auto grid max-w-[1200px] gap-8 px-5 sm:px-6 lg:grid-cols-[340px_1fr] lg:gap-14 lg:px-8">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="t-eyebrow text-summit-cyan">FAQ</p>
        <h2 id="faq-heading" className="t-h2 mt-3 text-white">
          Straight answers.
        </h2>
        <p className="t-body mt-4 text-[#C2CCDD]">Still have a question? Hear it live or talk to a person.</p>
        <div className="mt-6 flex flex-col gap-3">
          <a href={BOOKING_LINKS.book} className="btn-1">Book a 30 minute call</a>
          <a href={COMPANY.phoneHref} className="btn-2">Call {COMPANY.phone}</a>
        </div>
      </div>
      <Accordion type="single" collapsible className="card-dark px-5 sm:px-7 hover:!translate-y-0 hover:!border-white/[0.08]">
        {FAQS.map((f, i) => (
          <AccordionItem key={f.question} value={`faq-${i}`} className="border-white/[0.08]">
            <AccordionTrigger className="t-body min-h-[56px] text-left !font-display !font-bold text-white hover:no-underline">
              {f.question}
            </AccordionTrigger>
            <AccordionContent className="t-body text-[#C2CCDD]">
              {f.answer.includes('Privacy Policy') ? (
                <>
                  {f.answer.split('Privacy Policy')[0]}
                  <Link to="/privacy-policy" className="font-semibold text-summit-cyan underline">
                    Privacy Policy
                  </Link>
                  {f.answer.split('Privacy Policy')[1]}
                </>
              ) : (
                f.answer
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;

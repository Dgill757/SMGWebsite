import React from 'react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BOOKING_LINKS, COMPANY, IMPLEMENTATION_GUARANTEE } from '@/data/company';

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
  <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 bg-white py-14 text-summit-ink sm:py-16 lg:py-[84px]">
    <div className="mx-auto grid max-w-[1200px] gap-8 px-5 sm:px-6 lg:grid-cols-[340px_1fr] lg:gap-14 lg:px-8">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-blue">FAQ</p>
        <h2 id="faq-heading" className="mt-3 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight sm:text-[38px] lg:text-[44px]">
          Straight answers.
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-summit-slate">Still have a question? Hear it live or talk to a person.</p>
        <div className="mt-5 flex flex-col gap-3">
          <a href={BOOKING_LINKS.book} className="inline-flex items-center justify-center rounded-xl bg-summit-blue px-6 py-3.5 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#0058dd]">Book a 30 minute call</a>
          <a href={COMPANY.phoneHref} className="inline-flex items-center justify-center rounded-xl border-2 border-summit-blue px-6 py-[12px] font-display text-[15px] font-bold text-summit-blue transition-colors hover:bg-summit-blue hover:text-white">Call {COMPANY.phone}</a>
        </div>
      </div>
      <Accordion type="single" collapsible className="rounded-2xl border border-summit-line bg-summit-platinum px-5 sm:px-7">
        {FAQS.map((f, i) => (
          <AccordionItem key={f.question} value={`faq-${i}`} className="border-summit-line">
            <AccordionTrigger className="min-h-[56px] text-left font-display text-base font-bold text-summit-ink hover:no-underline sm:text-[17px]">
              {f.question}
            </AccordionTrigger>
            <AccordionContent className="text-[15.5px] leading-relaxed text-summit-slate">
              {f.answer.includes('Privacy Policy') ? (
                <>
                  {f.answer.split('Privacy Policy')[0]}
                  <Link to="/privacy-policy" className="font-semibold text-summit-blue underline">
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

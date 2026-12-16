import React from 'react';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { COMPANY, IMPLEMENTATION_GUARANTEE } from '@/data/company';

export const FAQS: { question: string; answer: string }[] = [
  {
    question: 'What does Summit Systems do?',
    answer:
      'We find where a company loses calls, leads and cash, fix it, and build the system that keeps it fixed. Summit Voice AI is the part of that system that answers your phones 24/7 and books the job.',
  },
  {
    question: 'Will it sound like a robot to my customers?',
    answer: `Hear it yourself. Call ${COMPANY.phone}. We set it up around your company, your services and your booking rules. AI systems can make mistakes, and we fix issues we are told about.`,
  },
  {
    question: 'Does it work with my CRM and calendar?',
    answer:
      'We connect it to the CRM and calendar you already use, such as GoHighLevel, HubSpot, Google Calendar and Outlook. Every integration is confirmed in writing before you sign, so you know what connects.',
  },
  {
    question: 'How long does setup take?',
    answer: `Setup is remote, so there is no on-site visit. We give you a go-live date before you start. ${IMPLEMENTATION_GUARANTEE}`,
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
    question: 'Is this only for roofing companies?',
    answer:
      'Roofing is where we have the most experience. The same system works for other home service companies that live on inbound calls, such as HVAC, plumbing, electrical, pool and landscaping.',
  },
  {
    question: 'What happens to my call data?',
    answer:
      'We use call recordings, transcripts and CRM data to run and improve your system. Details are in our Privacy Policy.',
  },
];

const FAQSection: React.FC = () => (
  <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 bg-summit-platinum py-20 text-summit-ink sm:py-24">
    <div className="mx-auto max-w-[860px] px-5">
      <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">FAQ</p>
      <h2 id="faq-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
        Straight answers.
      </h2>

      <Accordion type="single" collapsible className="mt-8 rounded-2xl border border-summit-line bg-white px-5 sm:px-7">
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

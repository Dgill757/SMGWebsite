// Service pages for Summit Voice AI. No prices here. Pricing is set in a written Order Form.

export interface ServiceFaq { question: string; answer: string }
export interface ServiceItem {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  lead: string;
  body: string[];
  bullets: string[];
  faqs: ServiceFaq[];
  division: 'Summit Voice AI' | 'Summit Marketing Group' | 'Summit Estimates' | 'Summit Systems';
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'voice-ai-receptionist',
    title: 'Voice AI receptionist for contractors',
    short: 'Answers every call 24/7, asks the right questions and books the job.',
    metaTitle: 'AI Receptionist for Contractors | Voice AI Receptionist | Summit Voice AI',
    metaDescription:
      'A voice AI receptionist for roofers and home service contractors. Answers every call 24/7, qualifies the caller and books the job. Nationwide, built in Germantown, Maryland by Summit Voice AI.',
    keywords: ['voice AI receptionist', 'AI receptionist for contractors', 'AI receptionist for roofers', '24/7 call answering', 'AI phone answering for home services'],
    lead: 'Your crew is on a roof. The phone rings. A homeowner with a leak calls the next company on the list. A voice AI receptionist makes sure that call gets answered every time.',
    body: [
      'Summit Voice AI is the voice AI receptionist division of Summit Systems. It answers inbound calls day and night, weekends and storm surges, in a natural voice, and it does not put callers on hold.',
      'It asks the questions your office would ask: name, address, what is going on, how urgent. It books the inspection or estimate on your calendar, texts the homeowner a confirmation and writes the lead into your CRM.',
      'We build it around how your company actually works, then keep tuning it. You can call the live demo line at (240) 474-0668 and hear it for yourself.',
    ],
    bullets: [
      'Answers every inbound call, 24/7 and during storm surges',
      'Qualifies the caller and captures address, problem and urgency',
      'Books inspections and estimates on your calendar',
      'Sends a confirmation text and updates your CRM',
      'Transfers to you when a human is the right answer',
    ],
    faqs: [
      { question: 'What is a voice AI receptionist?', answer: 'A voice AI receptionist is software that answers your business phone with a natural-sounding voice, has a real conversation with the caller and books the job. It replaces voicemail, not your crew.' },
      { question: 'Does it work for roofers and other contractors?', answer: 'Yes. Roofing is where we started and where most of our work is. We also build it for HVAC, plumbing, electrical, remodeling, pool, landscaping and other home service companies.' },
      { question: 'Can I hear it before I book a call?', answer: 'Yes. Call (240) 474-0668 and talk to it. Ask about a roof, then try to book an inspection.' },
      { question: 'What does a voice AI receptionist do on a call?', answer: 'It answers in under a second, 24/7, and asks the questions your office would ask: name, address, what is going on and how urgent. Then it books the inspection or estimate on your calendar, texts a confirmation and writes the lead into your CRM.' },
      { question: 'Does a voice AI receptionist work with my CRM and calendar?', answer: 'We connect it to the CRM and calendar you already use, such as GoHighLevel, HubSpot, ServiceTitan, Jobber, Google Calendar and Outlook. Every integration is confirmed in writing before you sign, so you know what connects.' },
      { question: 'How long does it take to set up a voice AI receptionist?', answer: 'Setup is remote, so there is no on-site visit. Most clients are onboarded and live within 48 to 72 hours. You get a go-live date before you start.' },
    ],
    division: 'Summit Voice AI',
  },
  {
    slug: 'revenue-leak-audit',
    title: 'Revenue leak audit',
    short: 'We look at your calls, follow-up and CRM and find where the money leaks out.',
    metaTitle: 'Revenue Leak Audit for Roofing and Home Service Companies | Summit Voice AI',
    metaDescription:
      'A revenue leak audit finds where your company loses calls, leads and cash: missed calls, slow follow-up, cold estimates and dead CRM contacts. Done by Summit Voice AI, a division of Summit Systems, nationwide.',
    keywords: ['revenue leak audit', 'business systems audit', 'missed call audit', 'roofing business audit', 'lead leakage'],
    lead: 'Most contractors do not have a lead problem. They have a leak problem. The audit shows you exactly where it is.',
    body: [
      'We start every engagement with a revenue leak audit. We look at how calls are answered, how fast leads get a response, what happens to estimates that never closed and how much old CRM data is sitting untouched.',
      'You get a plain-language picture of where jobs are slipping away and what each leak is likely costing you. Then we tell you what we would fix first.',
      'The audit is the first step of our Audit, Build, Optimize approach. Book a 30 minute call and we will start the conversation.',
    ],
    bullets: [
      'Missed calls and after-hours calls',
      'Speed to lead on new inquiries',
      'Estimates that went cold with no follow-up',
      'Old CRM contacts that never got a second touch',
      'Missing review requests after finished jobs',
    ],
    faqs: [
      { question: 'What does a revenue leak audit cover?', answer: 'Calls, lead response time, estimate follow-up, CRM data and review requests. We look at where opportunities disappear between the first contact and the finished job.' },
      { question: 'Do I need to change my software?', answer: 'No. We work with the CRM and calendar you already use where we can, and tell you plainly where we cannot.' },
    ],
    division: 'Summit Systems',
  },
  {
    slug: 'missed-call-recovery',
    title: 'Missed call recovery',
    short: 'Turn calls that go to voicemail into booked jobs.',
    metaTitle: 'Missed Call Recovery for Roofers and Contractors | Summit Voice AI',
    metaDescription:
      'Missed call recovery for roofers and home service companies. About 48% of home service calls never reach a person. We answer, text back and book the job. Summit Voice AI, nationwide.',
    keywords: ['missed call recovery', 'missed call text back', 'roofing missed calls', 'voice AI for contractors', 'after hours call answering'],
    lead: 'At a $9,500 average job, one missed call is a real number. Missing three to five a day adds up fast.',
    body: [
      'Missed call recovery means every call gets answered the first time. When it cannot be, the caller gets a text and a follow-up, not silence.',
      'We combine the voice AI receptionist with automatic text-back and follow-up so a homeowner who called at 9 pm on a Sunday still ends up on your calendar on Monday.',
    ],
    bullets: [
      'Answers calls the first time, any hour',
      'Automatic text-back when a call is missed',
      'Follow-up until the homeowner books or says no',
      'Every call logged in your CRM',
    ],
    faqs: [
      { question: 'What is missed call recovery?', answer: 'Missed call recovery is a system that makes sure a caller who does not reach a person still gets handled. A voice AI receptionist answers the call the first time, at any hour. If a call is still missed, the caller gets an automatic text and follow-up until they book or say no.' },
      { question: 'How many calls do contractors really miss?', answer: 'Invoca\'s 2026 home services benchmark report found that only 52% of calls to home service businesses are answered by a person, so about 48% are not. Many roofers miss several calls a day while they are on a roof or running a crew.' },
      { question: 'What happens when a homeowner calls after hours?', answer: 'The voice AI receptionist answers in under a second, 24/7. It asks what is going on, takes the name and address, books the inspection or estimate on your calendar, texts a confirmation and logs the lead in your CRM. The booked job is waiting for you the next morning.' },
      { question: 'How much does a missed call cost a roofing company?', answer: 'It depends on your job size and how many calls you miss. At an average roofing job of about $9,500 (Angi puts the 2026 national average roof replacement at $9,613), missing three calls a day is 1,095 missed calls a year. The free missed call calculator on this site runs the math with your own call volume and job value.' },
      { question: 'How fast can missed call recovery go live?', answer: 'Setup is remote, so there is no on-site visit. Most clients are onboarded and live within 48 to 72 hours, and you get a go-live date before you start. It connects to the CRM and calendar you already use, and every integration is confirmed in writing before you sign.' },
    ],
    division: 'Summit Voice AI',
  },
  {
    slug: 'crm-follow-up-automation',
    title: 'CRM and follow-up automation',
    short: 'Speed to lead, estimate rescue and database reactivation that run themselves.',
    metaTitle: 'CRM and Follow-Up Automation for Contractors | Summit Voice AI',
    metaDescription:
      'CRM setup, speed to lead, estimate follow-up and database reactivation for roofers and home service companies. Built and kept running by Summit Voice AI, nationwide.',
    keywords: ['CRM automation for contractors', 'speed to lead', 'database reactivation', 'estimate follow up automation', 'roofing CRM'],
    lead: 'New leads, open estimates and old contacts all need a follow-up. Doing it by hand does not scale. We build it into your CRM and keep it running.',
    body: [
      'We set up the CRM and calendar, wire in the pipeline and build the follow-up your team never has time for: a fast first response, text and email sequences, estimate rescue and database reactivation.',
      'In one roofing database reactivation campaign, about 4,000 existing leads turned into about 294 appointments and roughly $200,000 in attributable reported revenue.',
    ],
    bullets: [
      'CRM and calendar setup',
      'Speed-to-lead response on new inquiries',
      'Text and email follow-up sequences',
      'Estimate rescue for unsold quotes',
      'Database reactivation for old leads',
    ],
    faqs: [
      { question: 'What is database reactivation?', answer: 'It is a follow-up campaign to the leads already sitting in your CRM. Text and call follow-up wakes up people who asked for a quote months ago and never booked.' },
    ],
    division: 'Summit Systems',
  },
  {
    slug: 'ai-automations',
    title: 'Business systems builder and AI automations',
    short: 'Custom automations that tie your phones, CRM, calendar and reporting together.',
    metaTitle: 'Business Systems Builder and Automation Specialist | Summit Voice AI',
    metaDescription:
      'Summit Voice AI, a division of Summit Systems, is a business systems builder and automation specialist. We build AI automations that connect calls, leads, CRM, scheduling and reporting for contractors and service companies nationwide.',
    keywords: ['business systems builder', 'automation specialist', 'AI automations', 'workflow automation for contractors', 'business automation'],
    lead: 'A pile of apps is not a system. We build the connected system behind your front office and keep it working.',
    body: [
      'As a business systems builder, we design the workflows that move a lead from first contact to finished job and make sure nothing falls between steps.',
      'That includes AI automations for intake, scheduling, reminders and reporting, plus the dashboards that show you what is working. Our approach is Audit, Build, Optimize.',
    ],
    bullets: [
      'Workflow design from first call to finished job',
      'AI automations for intake, scheduling and reminders',
      'CRM pipelines and reporting',
      'A simple scorecard of calls answered, jobs booked and what is left to fix',
    ],
    faqs: [
      { question: 'What is a business systems builder?', answer: 'A company that designs and builds the connected software and automation behind how a business runs, instead of selling one disconnected tool.' },
    ],
    division: 'Summit Systems',
  },
  {
    slug: 'seo',
    title: 'SEO for roofing and home service companies',
    short: 'Local search work that gets the right homeowners to find you first.',
    metaTitle: 'SEO for Roofers and Home Service Companies | Summit Marketing Group',
    metaDescription:
      'SEO for roofing and home service companies from Summit Marketing Group, a division of Summit Systems. Local search, Google Business Profile and content that brings in homeowners.',
    keywords: ['SEO for roofers', 'roofing SEO', 'local SEO for contractors', 'home service SEO', 'Google Business Profile'],
    lead: 'If a homeowner cannot find you, they never get to call you. Search is where a lot of jobs start.',
    body: [
      'Summit Marketing Group handles SEO for contractors: local search, Google Business Profile, service pages and content that match how homeowners actually search.',
      'SEO works best with the rest of the system behind it. When the new traffic calls, the voice AI receptionist answers and the follow-up runs.',
    ],
    bullets: [
      'Local SEO and Google Business Profile',
      'Service and city pages',
      'Content for the questions homeowners search',
      'Tracking that ties calls and leads to search',
    ],
    faqs: [
      { question: 'Do you do SEO for contractors outside Maryland?', answer: 'Yes. We work with companies nationwide. We are based in Germantown, Maryland and serve the DC and Baltimore area as well.' },
    ],
    division: 'Summit Marketing Group',
  },
  {
    slug: 'smart-websites',
    title: 'Smart website builder',
    short: 'New websites built to turn visitors into calls and booked jobs.',
    metaTitle: 'Smart Website Builder for Contractors | Summit Voice AI',
    metaDescription:
      'A smart website builder for roofing and home service companies. New websites with voice AI, online booking and CRM follow-up built in. Summit Voice AI, nationwide.',
    keywords: ['smart website builder', 'website for roofers', 'contractor website design', 'AI website', 'voice enabled website'],
    lead: 'Your website should work like a front desk that never closes.',
    body: [
      'We build new websites that load fast, explain what you do in five seconds and push visitors to call or book. A smart website can also talk to visitors, answer common questions and book appointments on the spot.',
      'Everything connects to your CRM, so every form fill, call and booking lands in one place and triggers follow-up.',
    ],
    bullets: [
      'Fast, mobile-first websites',
      'Voice and chat that answer visitor questions',
      'Online booking tied to your calendar',
      'Forms and calls flowing into your CRM',
    ],
    faqs: [
      { question: 'Can the website talk to visitors?', answer: 'Yes. A smart website can use a voice AI assistant so visitors can ask a question and book an appointment without waiting for a callback.' },
    ],
    division: 'Summit Marketing Group',
  },
  {
    slug: 'review-automation',
    title: 'Review automation',
    short: 'Ask happy customers for a Google review right after the job.',
    metaTitle: 'Review Automation for Roofers and Contractors | Summit Voice AI',
    metaDescription:
      'Automated Google review requests for roofing and home service companies. Ask customers right after the job and build the reviews that win the next call. Summit Voice AI.',
    keywords: ['review automation', 'Google review requests', 'roofing reviews', 'reputation management for contractors'],
    lead: 'Reviews decide who gets the call. Most happy customers just never get asked.',
    body: [
      'We set up automatic review requests that go out right after a job is finished, with the link in a text so the customer can leave a review in seconds.',
      'It runs inside the same system as your follow-up, so it happens every time without anyone remembering to do it.',
    ],
    bullets: [
      'Review request sent after each finished job',
      'One-tap link to your Google review page',
      'Follow-up if the first request is missed',
      'Tracked in your CRM',
    ],
    faqs: [
      { question: 'Will this get me more Google reviews?', answer: 'Asking every customer at the right moment is the single biggest lever. We make the asking automatic.' },
    ],
    division: 'Summit Systems',
  },
  {
    slug: 'estimating-software',
    title: 'Estimating software (Summit Estimates)',
    short: 'Faster, more consistent estimates for roofing and home service companies.',
    metaTitle: 'Estimating Software for Roofers | Summit Estimates, a Summit Systems division',
    metaDescription:
      'Summit Estimates is the estimating software division of Summit Systems. Build faster, more consistent estimates for roofing and home service companies, nationwide.',
    keywords: ['estimating software', 'roofing estimating software', 'Summit Estimates', 'contractor estimating', 'roof estimate software'],
    lead: 'The estimate is where the job is won or lost. Summit Estimates is built to make it faster and more consistent.',
    body: [
      'Summit Estimates is the estimating division of Summit Systems. It is built for the way roofing and home service companies price work.',
      'Paired with our follow-up automation, unsold estimates do not go cold: they get a follow-up until the homeowner decides.',
    ],
    bullets: [
      'Faster estimate creation',
      'Consistent pricing logic for your crew',
      'Works with estimate follow-up and rescue automation',
    ],
    faqs: [
      { question: 'What is Summit Estimates?', answer: 'Summit Estimates is one of the divisions of Summit Systems, focused on estimating software for roofing and home service companies. Talk to us to see how it fits your company.' },
    ],
    division: 'Summit Estimates',
  },
];

export const getService = (slug?: string) => SERVICES.find((s) => s.slug === slug);

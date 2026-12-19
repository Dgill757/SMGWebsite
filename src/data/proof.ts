// Real client proof supplied by Dan Gill III. Do not remove or soften entries here.
export interface ProofTestimonial {
  company: string; name: string; role: string; quote: string; metric: string; initials: string; color: string;
}
export interface DetailedTestimonial {
  name: string; role: string; avatar: string; industry: string; quote: string;
  metrics: { label: string; value: string }[]; stars: number; accent: string;
}

export const COMPANY_TESTIMONIALS: ProofTestimonial[] = [
  {
    company: 'Teo Roofing',
    name: 'Teo',
    role: 'Owner',
    quote: 'We booked 582 appointments in 12 months. Ava answers calls we used to miss completely. That\'s over $4 million in revenue we would have left on the table.',
    metric: '582 Appointments / Year',
    initials: 'TR',
    color: '#00D9F5',
  },
  {
    company: 'Stonewall Roofing',
    name: 'Owner',
    role: 'Founder',
    quote: 'Before Ava, half our after-hours leads never called back. Now every call gets answered, every lead gets booked. It\'s like having a full office team at 3am.',
    metric: '100% After-Hours Coverage',
    initials: 'SR',
    color: '#0066FF',
  },
  {
    company: 'Black Label Roofing',
    name: 'Owner',
    role: 'CEO',
    quote: 'I was skeptical an AI could represent my brand. Within the first week Ava booked 11 appointments I would have missed. The ROI was immediate.',
    metric: '11 Appts - Week 1',
    initials: 'BL',
    color: '#00D9F5',
  },
  {
    company: 'Impact Roofing',
    name: 'Owner',
    role: 'General Manager',
    quote: 'Our crews are booked out 3 weeks. Ava handles the intake, qualifies every lead, and syncs it straight into our CRM. We\'ve never been more efficient.',
    metric: 'Booked 3 Weeks Out',
    initials: 'IR',
    color: '#0066FF',
  },
  {
    company: 'Proof Roofing',
    name: 'Owner',
    role: 'Owner/Operator',
    quote: 'We went from missing 60% of our leads to capturing 100% of them. The math is simple - at $15,000 per job, every saved call is a massive win.',
    metric: '60% -> 100% Lead Capture',
    initials: 'PR',
    color: '#00D9F5',
  },
  {
    company: 'Summit Client',
    name: 'Healthcare Director',
    role: 'Medical Practice',
    quote: 'Ava handles our after-hours patient inquiries flawlessly. Appointment booking, triage routing, follow-up - all automated. Our staff finally gets to focus on care.',
    metric: '40% Admin Time Saved',
    initials: 'HC',
    color: '#0066FF',
  },
];

export const CLIENT_TESTIMONIALS: DetailedTestimonial[] = [
  // ── Roofing (10) ──────────────────────────────────────────────────────────
  {
    name: 'John Peterson',
    role: 'Owner, Premier Roofing',
    avatar: 'JP',
    industry: 'Roofing',
    quote: 'We were missing 3-4 calls per day because our office staff was overwhelmed. Since Ava, we\'ve captured 100% of calls and increased monthly revenue by over $45,000. It pays for itself 50x over.',
    metrics: [
      { label: 'Appointments', value: '+127%' },
      { label: 'Monthly Revenue', value: '$45K+' },
      { label: 'Cost Reduction', value: '$8,500' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Derek Calloway',
    role: 'Owner, Summit Ridge Roofing',
    avatar: 'DC',
    industry: 'Roofing',
    quote: 'Storm season used to be absolute chaos, phones ringing off the hook, jobs slipping through our fingers. Ava now handles the surge flawlessly. We booked 38 inspections in a single weekend.',
    metrics: [
      { label: 'Storm Leads Booked', value: '38/wknd' },
      { label: 'Response Time', value: '<30 sec' },
      { label: 'Revenue Lift', value: '+$62K' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Marcus Webb',
    role: 'GM, All-Weather Roofing Co.',
    avatar: 'MW',
    industry: 'Roofing',
    quote: 'Our close rate jumped from 22% to 41% after deploying Ava. The instant response eliminates any window for the customer to call our competitor. We win because we\'re simply first.',
    metrics: [
      { label: 'Close Rate', value: '22% to 41%' },
      { label: 'Leads Lost', value: '0%' },
      { label: 'Annual ROI', value: '780%' },
    ],
    stars: 5, accent: '#00D9F5',
  },
  {
    name: 'Tyler Henson',
    role: 'CEO, Apex Roofing Solutions',
    avatar: 'TH',
    industry: 'Roofing',
    quote: 'I was spending 3 hours a day returning missed calls, now Ava handles everything and I focus on the business. We\'ve grown 60% this year without adding a single admin employee.',
    metrics: [
      { label: 'Admin Hours Saved', value: '3 hrs/day' },
      { label: 'YoY Growth', value: '+60%' },
      { label: 'New Hires Needed', value: '0' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Kevin Marsh',
    role: 'Owner, Reliable Roof & Restore',
    avatar: 'KM',
    industry: 'Roofing',
    quote: 'Ava qualifies every lead with the exact questions we trained it on. By the time a prospect gets to me, they\'re already pre-sold. My team closes jobs faster than ever before.',
    metrics: [
      { label: 'Pre-qualified Leads', value: '100%' },
      { label: 'Sales Cycle', value: '-40%' },
      { label: 'Revenue/Estimate', value: '+$3,200' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Brandon Schultz',
    role: 'Partner, ProTech Roofing',
    avatar: 'BS',
    industry: 'Roofing',
    quote: 'We tested three AI answering services. Ava wasn\'t even close, it actually sounds human and adapts to the conversation. Our customers think they\'re talking to our front desk.',
    metrics: [
      { label: 'Customer Satisfaction', value: '96%' },
      { label: 'Callbacks Needed', value: '-88%' },
      { label: 'First-Call Book Rate', value: '73%' },
    ],
    stars: 5, accent: '#00D9F5',
  },
  {
    name: 'Nathan Cruz',
    role: 'Owner, Cruz Roofing & Gutters',
    avatar: 'NC',
    industry: 'Roofing',
    quote: 'After-hours calls were going to voicemail and dying. Now Ava qualifies them, schedules the inspection, and sends a confirmation text, while I\'m watching my kids\' soccer games.',
    metrics: [
      { label: 'After-Hours Revenue', value: '+$18K/mo' },
      { label: 'Voicemails Left', value: '~0' },
      { label: 'Work-Life Balance', value: 'Restored' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Ryan Whitfield',
    role: 'CEO, Elevation Roofing Group',
    avatar: 'RW',
    industry: 'Roofing',
    quote: 'We expanded to three markets this year and Ava scaled with us instantly. No additional phone staff, no training headaches, just consistent, professional call handling across every location.',
    metrics: [
      { label: 'Markets Expanded', value: '3x' },
      { label: 'Staff Added', value: '0' },
      { label: 'Monthly Revenue', value: '+$90K' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Adam Fletcher',
    role: 'Owner, Pinnacle Roofing LLC',
    avatar: 'AF',
    industry: 'Roofing',
    quote: 'Insurance restoration is complex, lots of back-and-forth. Ava handles the intake, collects claim details, and books the adjuster walk-through. It\'s like having a licensed PA on staff.',
    metrics: [
      { label: 'Insurance Jobs/Month', value: '+34' },
      { label: 'Intake Time', value: '-70%' },
      { label: 'Annual Revenue Add', value: '$240K' },
    ],
    stars: 5, accent: '#00D9F5',
  },
  {
    name: 'Greg Hammond',
    role: 'Director of Sales, Anchor Roofing',
    avatar: 'GH',
    industry: 'Roofing',
    quote: 'Our sales team used to spend mornings chasing down bad leads. Now Ava filters everything, only serious, ready-to-buy homeowners make it into our CRM. Productivity is through the roof.',
    metrics: [
      { label: 'Lead Quality Score', value: '+55%' },
      { label: 'Sales Team Productivity', value: '+80%' },
      { label: 'Cost per Acquisition', value: '-$420' },
    ],
    stars: 5, accent: '#0066FF',
  },
  // ── HVAC (3) ──────────────────────────────────────────────────────────────
  {
    name: 'Sarah Williams',
    role: 'CEO, Elite Home Services (HVAC)',
    avatar: 'SW',
    industry: 'HVAC',
    quote: 'Ava has become our best salesperson. She never forgets to follow up, always sticks to the script, and has increased our close rate by 43%. It\'s like having a 24/7 sales team that never asks for a raise.',
    metrics: [
      { label: 'Leads Captured', value: '100%' },
      { label: 'Close Rate', value: '+43%' },
      { label: 'ROI', value: '684%' },
    ],
    stars: 5, accent: '#0066FF',
  },
  {
    name: 'Tom Reilly',
    role: 'Owner, Arctic Air HVAC',
    avatar: 'TR',
    industry: 'HVAC',
    quote: 'Ava paid for herself in the first week. Summer heat wave hit and instead of dropping calls, we booked 47 tune-ups in 3 days. Competitors were getting voicemails. We were getting jobs.',
    metrics: [
      { label: 'Payback Period', value: '1 week' },
      { label: 'Tune-Ups in 3 Days', value: '47' },
      { label: 'Competitive Edge', value: 'Massive' },
    ],
    stars: 5, accent: '#00D9F5',
  },
  {
    name: 'Lisa Park',
    role: 'Operations Manager, Cool Comfort HVAC',
    avatar: 'LP',
    industry: 'HVAC',
    quote: 'We integrated Ava with our service software in about 20 minutes. Now it auto-creates work orders and dispatches technicians from the same call that books the appointment. It\'s seamless.',
    metrics: [
      { label: 'Dispatch Automation', value: '100%' },
      { label: 'Integration Time', value: '20 min' },
      { label: 'Admin Overhead', value: '-65%' },
    ],
    stars: 5, accent: '#0066FF',
  },
  // ── Plumbing (2) ──────────────────────────────────────────────────────────
  {
    name: 'Michael Rodriguez',
    role: 'Director, Sunshine Plumbing',
    avatar: 'MR',
    industry: 'Plumbing',
    quote: 'Emergency calls used to go to voicemail after hours, we lost those customers. Now Ava handles every call, qualifies the emergency, and dispatches our on-call tech. After-hours revenue is up 215%.',
    metrics: [
      { label: 'After-Hours Rev.', value: '+215%' },
      { label: 'Customer Sat.', value: '97%' },
      { label: 'Annual Savings', value: '$127K' },
    ],
    stars: 5, accent: '#00D9F5',
  },
  {
    name: 'James Fontaine',
    role: 'Owner, Fontaine Plumbing & Drain',
    avatar: 'JF',
    industry: 'Plumbing',
    quote: 'We had a burst-pipe situation on a Sunday at 2am. Ava answered, triaged the emergency, sent the homeowner instructions to shut off the water, and had my on-call tech dispatched in 4 minutes. That\'s unbeatable.',
    metrics: [
      { label: 'Emergency Response', value: '4 min' },
      { label: 'After-Hours Jobs', value: '+$22K/mo' },
      { label: 'Customer Loyalty', value: '95%' },
    ],
    stars: 5, accent: '#0066FF',
  },
];

export interface CounterStat {
  end: number; prefix?: string; suffix?: string; label: string; sub: string;
}

/** Headline numbers. All confirmed by Dan Gill III. */
export const COUNTER_STATS: CounterStat[] = [
  { end: 84, prefix: '$', suffix: 'M+', label: 'Client revenue recovered annually', sub: 'Across active clients' },
  { end: 240, prefix: '$', suffix: 'M+', label: 'Total revenue recovered', sub: 'Across all clients, since 2022' },
  { end: 21000, suffix: '+', label: 'Appointments booked', sub: 'Booked by voice AI, no human effort' },
  { end: 42, suffix: '+', label: 'Roofing and service companies', sub: 'Roofing, home services and more' },
];

export const SECONDARY_FACTS = [
  { value: '100%', label: 'Call answer rate, 24/7/365' },
  { value: '<1 sec', label: 'Answer time' },
  { value: '48 to 72 hrs', label: 'Typical time to go live after onboarding' },
  { value: '48%', label: 'Of home service calls are not answered by a person (Invoca, 2026)' },
];

export interface CaseStudy {
  id: string;
  company: string;
  tag: string;
  headline: string;
  summary: string;
  featured?: boolean;
  metrics: { value: string; label: string }[];
  steps?: string[];
  quote?: string;
  quoteBy?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'teo-roofing',
    company: 'Teo Roofing',
    tag: 'Featured case study',
    headline: '582 appointments booked in 12 months',
    summary:
      'Teo Roofing used the Summit Voice AI receptionist to answer calls the team used to miss completely. At a 55% close rate and a $13,100 average job, that is more than $4.19M in recovered revenue.',
    featured: true,
    metrics: [
      { value: '582', label: 'Appointments in 12 months' },
      { value: '55%', label: 'Close rate' },
      { value: '$13,100', label: 'Average job' },
      { value: '$4.19M+', label: 'Revenue recovered' },
    ],
    steps: ['Every inbound call answered 24/7', 'Callers qualified and booked on the spot', 'Appointments synced into the CRM'],
    quote:
      'We booked 582 appointments in 12 months. Ava answers calls we used to miss completely. That\'s over $4 million in revenue we would have left on the table.',
    quoteBy: 'Teo, Owner, Teo Roofing',
  },
  {
    id: 'database-reactivation',
    company: 'Roofing database reactivation',
    tag: 'Case study',
    headline: '~$200,000 from leads that had gone cold',
    summary:
      'One roofing company ran a database reactivation campaign against its old CRM contacts. Text and call follow-up did the work. Nobody had to dial.',
    metrics: [
      { value: '~4,000', label: 'Existing leads contacted' },
      { value: '~294', label: 'Appointments booked' },
      { value: '~$200K', label: 'Attributable reported revenue' },
    ],
  },
  {
    id: 'storm-surge',
    company: 'Storm and heat-wave surges',
    tag: 'Case study',
    headline: '38 inspections in one weekend. 47 tune-ups in 3 days.',
    summary:
      'When the phones go crazy, a missed call is a lost job. Roofing and HVAC clients booked surge volume that used to roll to voicemail.',
    metrics: [
      { value: '38', label: 'Storm inspections, one weekend' },
      { value: '47', label: 'HVAC tune-ups, 3 days' },
      { value: '11', label: 'Appointments in week 1 (Black Label Roofing)' },
    ],
  },
  {
    id: 'close-rate',
    company: 'All-Weather Roofing Co.',
    tag: 'Case study',
    headline: 'Close rate from 22% to 41%',
    summary: 'Instant response closes the window where a homeowner calls the next roofer.',
    metrics: [
      { value: '22% to 41%', label: 'Close rate' },
      { value: '0%', label: 'Leads lost' },
      { value: '780%', label: 'Annual ROI' },
    ],
  },
];

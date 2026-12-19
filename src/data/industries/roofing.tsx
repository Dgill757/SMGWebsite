import { HardHat } from 'lucide-react';

// Copy for /industries/roofing. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
//
// Roofing is the ICP, so it gets the most specific page. Facts here are limited to what the site already states as proven:
// the Teo Roofing case study, the $9,500 average job and the 48% not-answered figure (sources in src/data/company.ts).
// No third-party statistics and no cost table, so the page does not need either to stand up.
const industry = {
  title: "AI Voice Assistant for Roofing Contractors: Answer Every Call, Book Every Inspection",
  subheading: "You are on a roof when the phone rings. The next roofer picks up. We make sure that roofer is you, every time.",
  icon: <HardHat className="w-12 h-12" />,
  description: "Roofing is a phone business. A homeowner with a leak calls the first few roofers they find and books whoever answers. Summit Voice AI for roofing answers every call day and night, asks the questions your crew would ask, books the inspection or estimate on your calendar and follows up on every open estimate afterwards.",
  metaTitle: "AI Voice Assistant for Roofing Contractors | Answer Every Call | Summit Voice AI",
  metaDescription: "A voice AI receptionist for roofing companies. Answers every call 24/7, books inspections and estimates, follows up on quotes and recovers missed-call revenue. See the Teo Roofing case study.",
  problems: [
    {
      title: "Calls Go Unanswered While You Are On the Roof",
      description: "About 48% of calls to home service businesses are not answered by a person, according to Invoca's 2026 home services benchmark report. A roofing owner is on a ladder, in a truck or with a customer for most of the day, so the phone rings out and the caller dials the next company.",
      statistic: "48% Not Answered"
    },
    {
      title: "Every Missed Call Is a Real Job",
      description: "At a $9,500 average job (Angi puts the 2026 national average roof replacement at $9,613), a handful of missed calls a day adds up to a very large number over a year. The calculator on this site shows the math with your own numbers.",
      statistic: "$9,500 Average Job"
    },
    {
      title: "Storms Flood the Phones All at Once",
      description: "After hail or wind, calls come in faster than any office can answer. The jobs go to whoever picks up first, and the rest roll to voicemail.",
      statistic: "Surge Volume"
    },
    {
      title: "Nights and Weekends Are Dark",
      description: "Homeowners call when they notice the leak, which is often at night or on a weekend. Voicemail is where those leads go to die.",
      statistic: "After Hours"
    },
    {
      title: "Estimates Go Quiet",
      description: "Most estimates need more than one follow-up before the customer decides. The crew is busy, so the follow-up never happens and the quote goes cold.",
      statistic: "Quotes Go Cold"
    }
  ],
  benefits: [
    "Every inbound call answered in under a second, 24 hours a day, including nights, weekends and storm surges",
    "Callers qualified with the questions your crew would ask: address, roof type, leak or inspection, insurance claim or not",
    "Inspections and estimates booked straight onto your calendar while the caller is still on the line",
    "A confirmation text goes out after the call and the appointment lands in your CRM",
    "Automatic follow-up on open estimates so quotes do not go quiet",
    "Database reactivation: text and call follow-up across the old leads already sitting in your CRM",
    "Call recordings and transcripts you can review whenever you want"
  ],
  comparisons: [
    { feature: "24/7 Availability", traditional: false, voiceAI: true },
    { feature: "Zero Hold Times", traditional: false, voiceAI: true },
    { feature: "Simultaneous Call Handling", traditional: false, voiceAI: true },
    { feature: "Books Inspections Automatically", traditional: false, voiceAI: true },
    { feature: "Estimate Follow-Up", traditional: false, voiceAI: true },
    { feature: "Customer Information Storage", traditional: true, voiceAI: true },
    { feature: "Walking the Roof", traditional: true, voiceAI: false }
  ],
  useCases: [
    {
      title: "After-Hours Storm Leak",
      description: "A homeowner notices a ceiling stain at 9:40 PM after a storm and calls the first roofer they find. This is a scripted example for illustration, not a recording of a customer call.",
      steps: [
        { type: "human" as const, text: "Hi, there is water coming through my ceiling after the storm. Can someone come look at it?" },
        { type: "ai" as const, text: "I am sorry about that. I can get an inspection on the calendar for you. What is the address of the property?" },
        { type: "human" as const, text: "412 Maple Court." },
        { type: "ai" as const, text: "Thank you. Is the water still coming in, and have you placed a bucket or a tarp?" },
        { type: "human" as const, text: "Still dripping a little. I put a bucket down." },
        { type: "ai" as const, text: "Good. I have tomorrow morning or tomorrow afternoon open for an inspection. Which works better?" },
        { type: "human" as const, text: "Morning please." },
        { type: "ai" as const, text: "You are booked for tomorrow morning. You will get a text confirmation in a minute and our team has your notes." }
      ],
      outcome: "The caller is booked while still on the line, the notes are in the CRM and the owner finds it all waiting in the morning."
    }
  ],
  faqs: [
    {
      question: "Will it sound like a robot to my customers?",
      answer: "It sounds like a calm, helpful receptionist and it answers in under a second. The fastest way to judge is to call (240) 474-0668 yourself or use the browser demo on the voice demos page."
    },
    {
      question: "Can it book inspections and estimates on my calendar?",
      answer: "Yes. It qualifies the caller, offers open times from your calendar, books the appointment and sends a confirmation text. The appointment and the call notes land in your CRM."
    },
    {
      question: "What happens when someone needs a person?",
      answer: "You decide the rules. Urgent or unusual calls can be passed to you or your office, and everything else is handled and logged so you can review it later."
    },
    {
      question: "How long does it take to go live?",
      answer: "Setup is done remotely and most companies are live in 48 to 72 hours. We agree the scope with you on a 30 minute call first."
    },
    {
      question: "Does it work with the CRM I already use?",
      answer: "We connect to the major CRMs and field service tools used by contractors, and we can set up a CRM for you if you do not have one. Ask about your specific tools on the call."
    },
    {
      question: "How do I see what it would be worth for my company?",
      answer: "Use the free calculator on this site. Enter how many calls you miss, your average job and your close rate, and it shows the math. It is arithmetic from your own numbers, not a promise."
    }
  ]
};

export default industry;

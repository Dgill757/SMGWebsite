import { Calculator, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/professional-services. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Professional Services</span>: <span className='text-gradient'>Streamline Client Acquisition</span>",
  subheading: "Capture inquiries 24/7, qualify prospects, and schedule consultations without interrupting billable work",
  icon: <Calculator className="w-12 h-12" />,
  description: "Financial advisors, CPAs, consultants, and other professional service providers face the constant challenge of balancing client acquisition with revenue-generating work. Summit Voice AI for Professional Services handles prospect inquiries, schedules consultations, and collects intake information, allowing professionals to focus on delivering high-value services rather than administrative tasks.",
  metaTitle: "AI Voice Assistant for Professional Services | Client Acquisition | Summit Voice AI",
  metaDescription: "Summit Voice AI streamlines client acquisition for financial advisors, CPAs, and consultants by automating prospect qualification, scheduling consultations, and collecting intake information 24/7.",
  problems: [
    {
      title: "Productivity Interruptions",
      description: "Professional service providers lose 2-3 hours of productive time daily handling phone inquiries from prospects that often don't match their ideal client profile. These constant interruptions damage focus on billable or high-value activities.",
      statistic: "38% Day Interrupted"
    },
    {
      title: "Seasonal Capacity Challenges",
      description: "Many professional service firms face extreme seasonal demand variation (e.g., tax season for accountants, year-end for financial advisors). Phone systems become overwhelmed, creating poor first impressions with potential clients.",
      statistic: "300% Call Volume Spike"
    },
    {
      title: "Ineffective Lead Qualification",
      description: "Without consistent screening procedures, professionals waste valuable consultation time with prospects who don't meet minimum revenue requirements or fit their specialized expertise areas.",
      statistic: "58% Unqualified Leads"
    },
    {
      title: "High Client Acquisition Costs",
      description: "The fully-loaded cost of acquiring a new client, including marketing, administrative time, and consultation hours, has risen dramatically, making efficient lead conversion essential for profitability.",
      statistic: "$1,200 Per Client"
    },
    {
      title: "Information Collection Gaps",
      description: "Incomplete pre-meeting information gathering leads to unproductive initial consultations, requiring additional meetings and extending the sales cycle unnecessarily.",
      statistic: "2.8 Meetings to Close"
    }
  ],
  benefits: [
    "24/7 inquiry handling that captures prospect information even during your busiest seasons",
    "Sophisticated qualification that identifies ideal clients based on your specific criteria",
    "Intelligent scheduling that respects your productivity patterns and focus time",
    "Comprehensive intake forms automatically collected before initial consultations",
    "Service matching that aligns prospect needs with your specific expertise areas",
    "Professional impression that enhances your brand and service positioning",
    "Seamless integration with CRM systems like Salesforce, HubSpot, and industry-specific platforms"
  ],
  comparisons: [
    { feature: "24/7 Availability", traditional: false, voiceAI: true },
    { feature: "Consistent Qualification", traditional: false, voiceAI: true },
    { feature: "Multi-Call Handling", traditional: false, voiceAI: true },
    { feature: "Calendar Protection", traditional: false, voiceAI: true },
    { feature: "Pre-Meeting Information", traditional: false, voiceAI: true },
    { feature: "Complex Advice", traditional: true, voiceAI: false },
    { feature: "Relationship Building", traditional: true, voiceAI: false }
  ],
  costs: {
    yearly: [
      { 
        title: "Administrative Assistant",
        human: "$48,000",
        ai: "$6,000",
        icon: <DollarSign className="h-4 w-4" />
      },
      { 
        title: "Benefits & Taxes",
        human: "$14,400",
        ai: "$0",
        icon: <Users className="h-4 w-4" />
      },
      { 
        title: "Training",
        human: "$3,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Lost Productive Time",
        human: "$96,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Turnover Costs",
        human: "$9,600",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$513,000",
      ai: "$18,000"
    },
    fiveYear: {
      human: "$855,000",
      ai: "$30,000"
    }
  },
  useCases: [
    {
      title: "Financial Advisor Prospect Qualification",
      description: "A potential client inquires about financial advisory services but needs to be qualified against the firm's minimum asset requirements.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, I'm looking for some help with retirement planning and investment management."
        },
        {
          type: "ai" as const,
          text: "Thank you for your interest in our financial advisory services. I'd be happy to help determine if we're the right fit for your needs. Our firm specializes in comprehensive financial planning and investment management for individuals approaching or in retirement. Could you share what specifically prompted you to look for financial guidance at this time?"
        },
        {
          type: "human" as const,
          text: "I'm about five years from retirement and want to make sure I'm on track. I've been managing my own investments but feel I need professional help now."
        },
        {
          type: "ai" as const,
          text: "That's a critical transition period, and professional guidance can certainly help optimize your strategy. To match you with the right advisor in our firm, we typically work with clients who have at least $500,000 in investable assets. Would you fall within this range?"
        },
        {
          type: "human" as const,
          text: "Yes, I have about $800,000 across various retirement accounts and some additional non-retirement investments."
        },
        {
          type: "ai" as const,
          text: "Excellent. Based on your situation, our Senior Advisor Thomas Williams, who specializes in retirement transition planning, would be an ideal match for your needs. He has helped many clients in similar situations optimize their retirement strategy. Would you prefer a virtual meeting or an in-person consultation at our office?"
        },
        {
          type: "human" as const,
          text: "I'd prefer in-person to start."
        },
        {
          type: "ai" as const,
          text: "Perfect. Thomas has availability next Tuesday at 10 AM or Thursday at 2 PM for in-person consultations. Before your meeting, it would be helpful to complete our pre-consultation questionnaire, which helps Thomas prepare a personalized discussion guide. Could I send this to your email?"
        }
      ],
      outcome: "High-value prospect properly qualified and matched with the appropriate advisor. Key qualifying information and preferences captured before the meeting, allowing the advisor to prepare specific recommendations tailored to the client's retirement timeline."
    },
    {
      title: "CPA Firm Tax Season Capacity Management",
      description: "During the busy tax season, a potential client calls about tax preparation services.",
      steps: [
        {
          type: "human" as const,
          text: "I need to find a new accountant to handle my taxes this year. My situation has gotten more complicated."
        },
        {
          type: "ai" as const,
          text: "Thank you for considering our firm for your tax preparation needs. To help us determine how we can best assist you, could you share what has changed in your tax situation?"
        },
        {
          type: "human" as const,
          text: "I started a small business last year as a consultant, and I also bought a rental property. I'm not sure how to handle all the deductions and depreciation."
        },
        {
          type: "ai" as const,
          text: "Congratulations on your new business and investment property. Those certainly do create new tax considerations. Our firm specializes in exactly these situations. To ensure you're matched with the right tax professional, could you give me a rough estimate of your business revenue and whether your consulting is a sole proprietorship, LLC, or corporation?"
        },
        {
          type: "human" as const,
          text: "It's an LLC with about $150,000 in revenue last year. The rental property was purchased in October."
        },
        {
          type: "ai" as const,
          text: "Thank you for that information. Based on your situation, you would work with one of our experienced business tax specialists. Given that we're in tax season, our next available new client appointments are on March 10th at 1 PM or March 13th at 9 AM. Would either of those work for you? I should mention that to meet the filing deadline, we recommend getting your information to us no later than March 15th."
        },
        {
          type: "human" as const,
          text: "The March 10th appointment works for me. What information should I bring?"
        },
        {
          type: "ai" as const,
          text: "Excellent. I've reserved March 10th at 1 PM for your appointment with Jenny Richards, our small business tax specialist. I'll email you our new client checklist that details all the documents to bring, including your previous year's return, business income and expenses, rental property closing documents, and any tax documents you've received. There's also a secure portal link where you can upload these documents in advance to make your appointment more productive. Would you like to receive text reminders about your appointment?"
        }
      ],
      outcome: "New tax client effectively scheduled during the busiest season while setting clear expectations about timing and documentation requirements. The firm maintains control over its calendar while still accommodating new business."
    }
  ],
  testimonial: {
    name: "Lisa Morgan",
    role: "Managing Partner",
    companyName: "Morgan Financial Advisors",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    quote: "Our financial advisory practice used to waste countless hours on unqualified prospect calls. Now Summit Voice AI pre-screens all inquiries against our minimum asset requirements and schedules meetings only with qualified prospects. My calendar is protected for client work and high-value activities, and our client acquisition efficiency has improved by 42%.",
    metrics: [
      { label: "Increase in Qualified Leads", value: "36%" },
      { label: "Reduction in Admin Costs", value: "28%" },
      { label: "Annual ROI", value: "740%" }
    ]
  },
  faqs: [
    {
      question: "How does the AI qualify prospects based on our specific criteria?",
      answer: "The AI is fully customizable to your exact qualification criteria, whether that's minimum asset levels for financial advisors, revenue thresholds for business consultants, or complexity factors for CPAs. The system asks a tailored sequence of qualification questions designed to identify your ideal clients while gracefully handling prospects who don't meet your criteria. For those who qualify, it collects detailed information to prepare you for the consultation. For those who don't fit your practice, it can provide alternative resources or referrals."
    },
    {
      question: "Can Summit Voice AI handle scheduling around my productivity patterns?",
      answer: "Absolutely. The system integrates with your calendar and respects your designated focus time, deep work blocks, and preferred meeting schedule. You can create rules like 'consultations only on Tuesday and Thursday afternoons' or 'no more than 3 prospect meetings per week' to protect your productivity. The AI offers only available times that conform to your rules while still accommodating high-value prospects efficiently."
    },
    {
      question: "How does the system handle confidentiality for sensitive financial or business information?",
      answer: "We agree in writing what the receptionist asks and what it records, and we collect only the information you specify. We do not claim compliance certifications. If your business is subject to rules such as SEC, FINRA or GLBA requirements, you review the setup against them before it goes live."
    },
    {
      question: "Can the AI help with seasonal capacity challenges like tax season?",
      answer: "Yes, the system excels at managing seasonal demand fluctuations. During peak periods, it can implement specialized scheduling protocols, dynamically adjust qualification criteria, provide accurate wait time estimates, and implement queue management for urgent requests. The AI can also assist with capacity planning by tracking inquiry volume patterns and helping you optimize staffing and availability during peak seasons."
    },
    {
      question: "How does Summit Voice AI integrate with our CRM and other professional systems?",
      answer: "We offer direct integrations with popular CRM systems including Salesforce, HubSpot, Redtail, Wealthbox, Microsoft Dynamics, and practice-specific platforms like CCH Axcess and Karbon. The AI creates new prospect records, schedules appointments, attaches intake forms, and logs all interactions automatically. For specialized systems, we provide API access or custom integration development to ensure seamless data flow."
    },
    {
      question: "Can the system collect different information based on service types?",
      answer: "Yes, the intake process is fully customizable based on the specific service the prospect is interested in. For example, tax preparation inquiries collect tax document information, while estate planning inquiries focus on family structure and asset questions. Financial planning prospects are asked about goals and current investments, while business consulting prospects are queried about industry, size, and specific challenges. Each service type can have its own unique qualification and information collection workflow."
    },
    {
      question: "How does the AI handle situations where a prospect doesn't meet our minimum requirements?",
      answer: "The system handles non-qualified prospects with professionalism and tact. Based on your preferences, it can: 1) refer them to more appropriate providers you designate for different segments, 2) offer self-service resources like guides or webinars for smaller clients, 3) place them in a nurture program for prospects who may qualify in the future, or 4) explain your minimum requirements and alternative options. The approach is customized to maintain your brand reputation while focusing your time on ideal clients."
    }
  ]
};

export default industry;

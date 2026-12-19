import { Scale, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/legal. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Legal Practices</span>: <span className='text-gradient'>Transform Client Intake</span>",
  subheading: "Capture leads 24/7, qualify potential clients, and schedule consultations while maximizing billable hours",
  icon: <Scale className="w-12 h-12" />,
  description: "Law firms and legal practices face unique challenges balancing client acquisition with billable time. Summit Voice AI for Legal creates a seamless intake process that screens potential clients, schedules consultations, and collects case information, allowing attorneys to focus on high-value casework rather than administrative tasks.",
  metaTitle: "AI Voice Assistant for Legal Practices | Case Intake Automation | Summit Voice AI",
  metaDescription: "Summit Voice AI transforms legal practice management by automating client intake, qualifying potential cases, scheduling consultations, and collecting case information 24/7.",
  problems: [
    {
      title: "Billable Hour Dilemma",
      description: "Attorneys face constant tension between client development and billable work. Phone interruptions for initial inquiries cost the average attorney 2-3 billable hours daily, equating to $75,000+ in annual lost revenue.",
      statistic: "$75K Lost Revenue"
    },
    {
      title: "After-Hours Inquiry Loss",
      description: "Legal emergencies don't follow business hours. Criminal matters, injuries, and urgent business issues often arise evenings and weekends, when competitors with 24/7 intake capture these high-value cases.",
      statistic: "38% After-Hours Calls"
    },
    {
      title: "Inefficient Intake Screening",
      description: "Without proper pre-screening, attorneys waste valuable consultation time with cases outside their practice areas or clients who can't afford their services. These consultations rarely convert and drain profitability.",
      statistic: "62% Unqualified"
    },
    {
      title: "Inconsistent Consultation Prep",
      description: "Initial consultations often begin without comprehensive case information, making them less productive and requiring follow-up. This elongates the sales cycle and reduces conversion rates.",
      statistic: "41% Conversion Gap"
    },
    {
      title: "Receptionist Turnover",
      description: "Legal receptionists face high burnout from the emotional nature of crisis calls and repetitive inquiry handling. Annual turnover averages 33%, creating inconsistent client experiences and recurring training costs.",
      statistic: "33% Annual Turnover"
    }
  ],
  benefits: [
    "24/7 case intake that captures critical details and urgency levels regardless of when clients call",
    "Sophisticated case screening that qualifies potential clients based on practice areas, case value, and ability to pay",
    "Calendar integration that schedules consultation appointments without attorney involvement",
    "Comprehensive intake forms automatically collected before consultations",
    "Case urgency assessment that prioritizes time-sensitive legal matters",
    "Conflict checking questions that protect your ethical obligations",
    "Seamless integration with practice management systems like Clio, MyCase, and PracticePanther"
  ],
  comparisons: [
    { feature: "24/7 Availability", traditional: false, voiceAI: true },
    { feature: "Consistent Intake Process", traditional: false, voiceAI: true },
    { feature: "Multi-Call Handling", traditional: false, voiceAI: true },
    { feature: "Case Value Assessment", traditional: true, voiceAI: true },
    { feature: "Initial Conflict Checking", traditional: true, voiceAI: true },
    { feature: "Complex Legal Advice", traditional: true, voiceAI: false },
    { feature: "Emotional Support", traditional: true, voiceAI: false }
  ],
  costs: {
    yearly: [
      { 
        title: "Legal Receptionist",
        human: "$52,000",
        ai: "$6,000",
        icon: <DollarSign className="h-4 w-4" />
      },
      { 
        title: "Benefits & Taxes",
        human: "$15,600",
        ai: "$0",
        icon: <Users className="h-4 w-4" />
      },
      { 
        title: "Training",
        human: "$3,500",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Lost Billable Hours",
        human: "$75,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Turnover Costs",
        human: "$17,160",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$489,780",
      ai: "$18,000"
    },
    fiveYear: {
      human: "$816,300",
      ai: "$30,000"
    }
  },
  useCases: [
    {
      title: "Personal Injury Case Intake",
      description: "A potential client calls regarding an auto accident injury case outside of business hours.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, I was in a car accident yesterday and I think I need a lawyer. The other driver ran a red light and hit my car."
        },
        {
          type: "ai" as const,
          text: "I'm sorry to hear about your accident. First, are you safe and have you received medical attention for any injuries?"
        },
        {
          type: "human" as const,
          text: "Yes, I went to the emergency room yesterday. They said I have whiplash and a possible concussion."
        },
        {
          type: "ai" as const,
          text: "I'm glad you've been seen by a doctor. That's very important both for your health and for documenting your injuries. To help us understand if we can assist you, I need to gather some information. First, when and where did the accident occur?"
        },
        {
          type: "human" as const,
          text: "It happened yesterday around 5 PM at the intersection of Main Street and Oak Avenue."
        },
        {
          type: "ai" as const,
          text: "Thank you. Was a police report filed, and did you collect the other driver's insurance information?"
        },
        {
          type: "human" as const,
          text: "Yes to both. The police came and took statements, and I have the other driver's insurance details."
        },
        {
          type: "ai" as const,
          text: "That's excellent. Based on what you've shared, this appears to be a case our firm can help with. Our personal injury attorneys have extensive experience with similar cases and have recovered substantial compensation for clients in your situation. I can schedule a free consultation with attorney Jennifer Martinez, who specializes in auto accident cases. She has availability tomorrow at 10 AM or 2 PM. Would either time work for you?"
        }
      ],
      outcome: "High-value personal injury case captured after hours, with crucial statute of limitations clock already running. Initial case details collected and an urgent consultation scheduled, positioning the firm to sign a client who might otherwise have called competitors."
    },
    {
      title: "Business Formation Client Qualification",
      description: "An entrepreneur wants to form a new business entity but needs guidance on the appropriate structure.",
      steps: [
        {
          type: "human" as const,
          text: "I'm starting a new business and need help deciding whether to form an LLC or corporation."
        },
        {
          type: "ai" as const,
          text: "Congratulations on your new business venture. Our firm has helped hundreds of entrepreneurs establish the right legal structure. To better understand your needs, could you tell me a bit about the nature of your business?"
        },
        {
          type: "human" as const,
          text: "I'm launching a software development company that creates custom applications for healthcare providers."
        },
        {
          type: "ai" as const,
          text: "Thank you. A technology company in the healthcare space certainly has specific legal considerations. A few more questions will help us provide the best guidance: Do you plan to seek outside investors or venture capital funding in the next 1-2 years?"
        },
        {
          type: "human" as const,
          text: "Yes, we're planning to raise a seed round within the next year."
        },
        {
          type: "ai" as const,
          text: "And approximately what revenue do you expect in the first year, and how many employees or contractors do you anticipate hiring?"
        },
        {
          type: "human" as const,
          text: "We're projecting about $500,000 in revenue and will probably hire 5-7 developers as contractors initially."
        },
        {
          type: "ai" as const,
          text: "Based on your plans for outside investment, projected revenue, and hiring needs, you would benefit from our business formation package that includes entity selection, formation, initial governance documents, and contractor agreements. Attorney Michael Chen specializes in technology startups and can provide detailed guidance on the optimal structure for investor readiness. His consultation fee is $350, which is credited toward any formation services you select. Would you like to schedule a consultation with him this week?"
        }
      ],
      outcome: "Potential business client properly qualified and matched with the appropriate attorney specializing in their industry. Key qualifying information collected before the consultation, allowing the attorney to prepare specific recommendations tailored to the client's goals."
    }
  ],
  testimonial: {
    name: "James Wilson, Esq.",
    role: "Managing Partner",
    companyName: "Wilson Law Partners",
    image: "https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    quote: "As a solo practitioner, I was overwhelmed with calls that interrupted my billable work. Now my AI assistant qualifies leads, schedules consultations, and collects client information, allowing me to focus entirely on actual legal work. My billable hours have increased by 24% and my client conversion rate has improved by 35%.",
    metrics: [
      { label: "Increase in Billable Hours", value: "24%" },
      { label: "Improvement in Conversion", value: "35%" },
      { label: "Annual ROI", value: "920%" }
    ]
  },
  faqs: [
    {
      question: "Does this affect attorney-client privilege?",
      answer: "We do not give legal advice, and we do not promise privilege protection. Before anything goes live we agree in writing what the receptionist asks and records, and you review it against your own ethics rules. Your firm remains responsible for its professional obligations."
    },
    {
      question: "How does the AI handle initial conflict checking?",
      answer: "The AI can perform preliminary conflict checking by collecting adverse party information and checking it against your firm's conflict database through our secure API integrations. The system can be configured to ask specific questions about opposing parties, related entities, and other potential conflicts based on your firm's practice areas. If a potential conflict is identified, the system can route the inquiry accordingly or provide appropriate disclaimers."
    },
    {
      question: "Can the system handle different practice areas with specialized intake questions?",
      answer: "Yes, the system supports practice-specific intake workflows. For example, personal injury intakes collect incident details, insurance information, and injury documentation. Estate planning intakes focus on family structure and asset questions. Business formation intakes gather entity type preferences and growth projections. You can customize intake questions for each practice area to ensure you collect exactly the information your attorneys need."
    },
    {
      question: "How does Summit Voice AI integrate with our practice management software?",
      answer: "We offer direct integrations with popular legal practice management systems including Clio, MyCase, PracticePanther, Smokeball, Rocket Matter, and others. The AI can create new contacts, schedule consultations, attach intake forms, and log communication records directly in your existing system. For specialized or proprietary systems, we provide API access or custom integration development."
    },
    {
      question: "Can we customize the AI to use our firm's specific consultation fee structure?",
      answer: "Absolutely. The system can be programmed with your exact fee structure, including consultation fees, retainer requirements, contingency percentages, and fee schedules for different practice areas or attorneys. The AI can communicate these fees appropriately during the intake process, set proper client expectations, and even facilitate initial fee payments through secure payment processing integrations."
    },
    {
      question: "How does the system handle legal emergencies that require immediate attention?",
      answer: "For urgent legal matters, such as criminal arrests, emergency restraining orders, or time-sensitive filings, the AI implements your custom escalation protocols. This might include immediate text notifications to on-call attorneys, prioritized call routing, or urgent case flagging. You define exactly what constitutes an emergency in your practice areas and how you want those situations handled."
    },
    {
      question: "Is the system trained to avoid giving unauthorized legal advice?",
      answer: "Yes, the AI is specifically programmed to avoid providing anything that could be construed as legal advice. It clearly communicates its role in intake and scheduling rather than legal guidance. The system is trained to recognize and deflect questions seeking legal opinions, providing appropriate disclaimers and focusing on connecting potential clients with your attorneys rather than attempting to address legal questions directly."
    }
  ]
};

export default industry;

import { Headphones, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/customer-service. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Call Centers</span>: <span className='text-gradient'>Transform Customer Experience</span>",
  subheading: "Handle routine inquiries, reduce hold times, and support human agents during volume spikes",
  icon: <Headphones className="w-12 h-12" />,
  description: "Call centers struggle with unpredictable volume spikes, high agent turnover, and balancing quality with efficiency. Summit Voice AI for Call Centers creates a hybrid model where AI handles routine inquiries and data collection while seamlessly escalating complex situations to your human agents, improving customer experience, reducing costs, and maintaining service quality.",
  metaTitle: "AI Voice Assistant for Call Centers | Customer Service Automation | Summit Voice AI",
  metaDescription: "Summit Voice AI transforms call center operations by automating routine inquiries, reducing hold times, supporting human agents during volume spikes, and improving customer satisfaction.",
  problems: [
    {
      title: "Unpredictable Call Volume Spikes",
      description: "Call centers face sudden volume surges from marketing campaigns, product issues, or external events. These spikes lead to long hold times, abandoned calls, and customer frustration that damages brand reputation.",
      statistic: "24% Abandonment Rate"
    },
    {
      title: "High Agent Turnover",
      description: "Call center annual turnover averages 30-45%, creating constant recruitment and training costs. New agents have lower productivity and higher error rates, further impacting customer experience.",
      statistic: "38% Annual Turnover"
    },
    {
      title: "Routine Inquiry Inefficiency",
      description: "Up to 70% of call center volume consists of repetitive questions that could be automated (order status, account information, basic troubleshooting). These consume valuable agent time that could be applied to complex issues.",
      statistic: "70% Routine Inquiries"
    },
    {
      title: "Inconsistent Customer Experience",
      description: "Quality varies widely between agents and during different volume periods. Customers receive different answers to the same questions, creating confusion and additional follow-up calls.",
      statistic: "42% Quality Variation"
    },
    {
      title: "Rising Labor Costs",
      description: "The fully-loaded cost per call center agent continues to rise with wage pressure, benefits, infrastructure, and management overhead. This challenges traditional staffing models, especially for 24/7 coverage.",
      statistic: "$65K Per Agent Annually"
    }
  ],
  benefits: [
    "24/7 consistent handling of routine inquiries with zero hold time",
    "Intelligent call deflection that resolves simple issues without agent involvement",
    "Dynamic scaling during volume spikes without staffing changes",
    "Comprehensive pre-agent information collection that improves first call resolution",
    "Multilingual support capabilities across dozens of languages",
    "Consistent compliance with required disclosures and procedures",
    "Detailed analytics on inquiry types, resolution rates, and escalation reasons"
  ],
  comparisons: [
    { feature: "Zero Hold Times", traditional: false, voiceAI: true },
    { feature: "Instant Scaling", traditional: false, voiceAI: true },
    { feature: "24/7/365 Availability", traditional: false, voiceAI: true },
    { feature: "Consistent Quality", traditional: false, voiceAI: true },
    { feature: "Multi-Language Support", traditional: false, voiceAI: true },
    { feature: "Complex Problem Solving", traditional: true, voiceAI: false },
    { feature: "Emotional Intelligence", traditional: true, voiceAI: false }
  ],
  costs: {
    yearly: [
      { 
        title: "Agent Salaries (10)",
        human: "$450,000",
        ai: "$60,000",
        icon: <DollarSign className="h-4 w-4" />
      },
      { 
        title: "Benefits & Taxes",
        human: "$135,000",
        ai: "$0",
        icon: <Users className="h-4 w-4" />
      },
      { 
        title: "Training & Quality",
        human: "$65,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Management Overhead",
        human: "$95,000",
        ai: "$12,000",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Turnover Costs",
        human: "$171,000",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$2,748,000",
      ai: "$216,000"
    },
    fiveYear: {
      human: "$4,580,000",
      ai: "$360,000"
    }
  },
  useCases: [
    {
      title: "Order Status Inquiry Resolution",
      description: "A customer calls to check on the status of their recent order, a high-volume routine inquiry type.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, I placed an order three days ago and wanted to check on when it will be delivered."
        },
        {
          type: "ai" as const,
          text: "I'd be happy to help you check your order status. Could you provide either your order number or the email address used to place the order?"
        },
        {
          type: "human" as const,
          text: "My email is customer@example.com."
        },
        {
          type: "ai" as const,
          text: "Thank you. I've found your recent order #RT78954 for the Ultra Premium Wireless Headphones placed on June 12th. Your order has been shipped via UPS Ground and is currently in transit. The tracking information shows an expected delivery date of June 16th. Would you like me to send this tracking information to your email or phone?"
        },
        {
          type: "human" as const,
          text: "Yes, please text it to me at 555-123-4567."
        },
        {
          type: "ai" as const,
          text: "I've sent the tracking information to 555-123-4567. You should receive it momentarily. The text includes a link to monitor your package's journey in real-time. Is there anything else you needed help with regarding your order?"
        },
        {
          type: "human" as const,
          text: "That's all I needed. Thanks for the help!"
        },
        {
          type: "ai" as const,
          text: "You're welcome! We appreciate your business. If you have any other questions once your headphones arrive, please don't hesitate to contact us again. Have a wonderful day!"
        }
      ],
      outcome: "Routine inquiry handled completely by AI without agent involvement, providing instant resolution without hold time. The customer receives the exact information needed along with proactive delivery of tracking details to their preferred channel."
    },
    {
      title: "Technical Support with Agent Escalation",
      description: "A customer experiences an issue with their product that begins with troubleshooting but requires escalation to a specialist.",
      steps: [
        {
          type: "human" as const,
          text: "My new smart thermostat keeps disconnecting from WiFi every few hours."
        },
        {
          type: "ai" as const,
          text: "I'm sorry to hear you're experiencing connection issues with your smart thermostat. I can help troubleshoot this with you. First, could you tell me which model of our smart thermostat you have?"
        },
        {
          type: "human" as const,
          text: "It's the EcoTemp TX-550 that I installed last week."
        },
        {
          type: "ai" as const,
          text: "Thank you. WiFi disconnection on the TX-550 is often related to signal strength or router compatibility. Let's try a few quick troubleshooting steps. First, have you tried power cycling the thermostat by turning it off for 30 seconds and then back on?"
        },
        {
          type: "human" as const,
          text: "Yes, I've tried that several times. It reconnects but then drops again after a few hours."
        },
        {
          type: "ai" as const,
          text: "I see. Let's check your WiFi signal strength. How far is the thermostat from your wireless router, and are there any walls or large objects between them?"
        },
        {
          type: "human" as const,
          text: "The router is about 15 feet away with just one wall between them. All my other devices connect fine in that location."
        },
        {
          type: "ai" as const,
          text: "Thank you for that information. Based on what you've described, this sounds like it could be a firmware issue or possibly a hardware defect. I'd like to connect you with our technical specialist who can perform advanced diagnostics and resolve this issue for you. The current wait time for a specialist is approximately 2 minutes. While you wait, could you please have the thermostat's serial number ready? It's located on the back of the device or on the packaging."
        }
      ],
      outcome: "Initial troubleshooting handled by AI, collecting vital diagnostic information before a necessary escalation to a human agent. The customer avoids repeating information, and the specialist receives complete context for efficient resolution."
    }
  ],
  testimonial: {
    name: "Marcus Johnson",
    role: "Customer Experience Director",
    companyName: "Global Connect Services",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    quote: "Implementing Summit Voice AI allowed us to handle a 45% increase in call volume without adding staff. Our average handle time decreased by 35%, customer satisfaction scores improved by 24 points, and we reduced our cost per contact by 42%. Most importantly, our human agents now focus on complex issues where they add the most value.",
    metrics: [
      { label: "Reduction in Cost Per Contact", value: "42%" },
      { label: "Improvement in CSAT", value: "+24 pts" },
      { label: "Decrease in Handle Time", value: "35%" }
    ]
  },
  faqs: [
    {
      question: "How does the AI know when to handle an inquiry versus escalating to a human agent?",
      answer: "The system uses a sophisticated decision engine with multiple factors: 1) Intent recognition identifies the customer's specific need, 2) Complexity assessment evaluates whether the issue falls within AI capabilities, 3) Emotional analysis detects customer frustration or sensitivity requiring human empathy, and 4) Customer preference honors requests to speak with a human. You configure which inquiry types are AI-eligible versus always-escalate, and the system continuously learns from successful and unsuccessful interactions."
    },
    {
      question: "Can Summit Voice AI integrate with our existing call center infrastructure?",
      answer: "Yes, we offer flexible integration options with all major call center platforms including Genesys, NICE inContact, Five9, Talkdesk, Avaya, and others. The system can be deployed as a front-end solution that hands off to your existing IVR or agent desktop, or as a comprehensive replacement for certain call flows. We also integrate with CRM systems like Salesforce, Zendesk, and ServiceNow to maintain a unified customer record across all interactions."
    },
    {
      question: "How does the agent handoff work when escalation is needed?",
      answer: "When escalation is required, the system performs a warm transfer to the appropriate agent based on your skill-based routing rules. The agent receives a complete transcript of the conversation, all collected customer information, the specific reason for escalation, and any relevant customer history from integrated systems. This eliminates the frustrating customer experience of repeating information and provides agents with full context for efficient resolution."
    },
    {
      question: "Can the system handle multiple languages for international customer support?",
      answer: "Absolutely. The AI supports over 30 languages and can automatically detect the caller's language and respond accordingly. This enables truly global 24/7 support without maintaining multilingual staff around the clock. For each supported language, you can customize the voice, terminology, and cultural nuances to ensure an authentic, localized experience that respects regional differences in communication styles."
    },
    {
      question: "How does Summit Voice AI maintain compliance with required disclosures and procedures?",
      answer: "The system is programmed to consistently deliver required disclosures, consent language, and compliance statements based on your industry regulations and company policies. Whether it's financial services disclosures, healthcare privacy statements, or recorded call notifications, these elements are delivered with 100% consistency. The system also maintains detailed compliance logs and can be configured for mandatory supervisor review of sensitive transactions."
    },
    {
      question: "What analytics and insights does the system provide about customer interactions?",
      answer: "Our comprehensive analytics dashboard provides detailed insights including: 1) Call volume patterns by time, date and inquiry type, 2) Automation rate and escalation reasons, 3) Customer sentiment analysis, 4) Common questions and emerging issues, 5) Resolution rate by issue type, and 6) Opportunity analysis for automation improvement. These insights help continuously optimize both AI and human agent performance while identifying product or policy issues early."
    },
    {
      question: "How can we measure the ROI of implementing Summit Voice AI in our call center?",
      answer: "We provide a detailed ROI framework that measures multiple value dimensions: 1) Direct labor savings from automation of routine inquiries, 2) Reduced cost-per-contact across your operation, 3) Decreased abandonment rate value based on your conversion metrics, 4) Improved first-call resolution value, 5) Extended hours value without incremental staffing, and 6) Customer satisfaction impact on retention and lifetime value. Most clients achieve full ROI within 3-6 months of implementation."
    }
  ]
};

export default industry;

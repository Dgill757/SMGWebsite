import { Home, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/real-estate. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Real Estate</span>: <span className='text-gradient'>Never Miss Another Lead</span>",
  subheading: "Capture inquiries 24/7, qualify buyers and sellers, and schedule showings while you're with clients",
  icon: <Home className="w-12 h-12" />,
  description: "Real estate professionals juggle client meetings, showings, and constant inquiries, often missing valuable leads when unavailable. Summit Voice AI for Real Estate captures every call, qualifies prospects, schedules showings, and delivers property information 24/7, ensuring no opportunity slips through the cracks.",
  metaTitle: "AI Voice Assistant for Real Estate | Lead Capture & Scheduling | Summit Voice AI",
  metaDescription: "Never miss another real estate lead! Summit Voice AI captures inquiries 24/7, qualifies buyers and sellers, schedules showings, and delivers property information while you're with clients.",
  problems: [
    {
      title: "Missed Lead Opportunities",
      description: "Real estate agents often miss calls while in showings or closings. Studies show that 78% of buyers go with the first agent who responds, making every missed call a potentially lost commission.",
      statistic: "78% First Response"
    },
    {
      title: "Inefficient Lead Qualification",
      description: "Agents spend hours speaking with unqualified prospects. Without proper pre-screening, up to 50% of an agent's time is spent with buyers who aren't mortgage-qualified or sellers not ready to list.",
      statistic: "50% Time Wasted"
    },
    {
      title: "Poor After-Hours Response",
      description: "Many property inquiries occur evenings and weekends when agents are off-duty. Without 24/7 coverage, these high-intent leads often contact multiple agents and go with the first to respond.",
      statistic: "35% After-Hours Calls"
    },
    {
      title: "Scheduling Complexities",
      description: "Coordinating showings between interested buyers, current occupants, and agent availability creates logistical challenges and communication bottlenecks that delay showings and frustrate all parties.",
      statistic: "3.8 Day Avg. Delay"
    },
    {
      title: "Inconsistent Follow-Up",
      description: "The demands of active deals often cause agents to neglect consistent follow-up with early-stage leads, resulting in lower conversion rates and leaving potential commissions unclaimed.",
      statistic: "68% Without Follow-up"
    }
  ],
  benefits: [
    "24/7 lead capture ensures no inquiry goes unanswered, even while you're in meetings or showings",
    "Advanced lead qualification that pre-screens buyers for mortgage readiness and price range",
    "Intelligent property matching that suggests listings based on buyer criteria and preferences",
    "Automated scheduling system for showings that coordinates between all parties without phone tag",
    "Instant property information delivery via text/email when prospects inquire about specific listings",
    "Consistent follow-up sequences that nurture leads until they're ready to transact",
    "Full integration with popular CRM systems like Top Producer, Realvolve, and Follow Up Boss"
  ],
  comparisons: [
    { feature: "24/7 Availability", traditional: false, voiceAI: true },
    { feature: "Simultaneous Call Handling", traditional: false, voiceAI: true },
    { feature: "Automated Lead Qualification", traditional: false, voiceAI: true },
    { feature: "Instant Property Info", traditional: false, voiceAI: true },
    { feature: "Showing Coordination", traditional: true, voiceAI: true },
    { feature: "CRM Integration", traditional: true, voiceAI: true },
    { feature: "Complex Negotiation", traditional: true, voiceAI: false }
  ],
  costs: {
    yearly: [
      { 
        title: "Admin Assistant",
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
        human: "$2,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Evening/Weekend Coverage",
        human: "$12,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Lead Opportunity Cost",
        human: "$36,000",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$338,400",
      ai: "$18,000"
    },
    fiveYear: {
      human: "$564,000",
      ai: "$30,000"
    }
  },
  useCases: [
    {
      title: "Buyer Lead Qualification & Property Matching",
      description: "A potential buyer calls about a property they saw online, but it's not actually the best fit for their needs.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, I'm interested in the house on 742 Maple Street that I saw on your website."
        },
        {
          type: "ai" as const,
          text: "I'd be happy to tell you more about our listing at 742 Maple Street. To make sure I provide you with the most relevant information, may I ask a few questions about what you're looking for in a home?"
        },
        {
          type: "human" as const,
          text: "Sure, we need at least 4 bedrooms and a finished basement. We have two kids and want good schools."
        },
        {
          type: "ai" as const,
          text: "Thank you for sharing that. The property on Maple Street has 3 bedrooms and an unfinished basement. However, we have 2 other listings that match your criteria better, including a 4-bedroom home in the award-winning Lincoln school district. Would you like information about these properties instead?"
        },
        {
          type: "human" as const,
          text: "Yes, that sounds much better for our needs."
        },
        {
          type: "ai" as const,
          text: "Great! I can send you details about these properties right away. Could I have your name and email address to send the listings?"
        },
        {
          type: "human" as const,
          text: "My name is Jennifer Williams, and my email is jennifer.williams@email.com."
        },
        {
          type: "ai" as const,
          text: "Perfect, Jennifer. I've sent the listings to your email. Would you like to schedule a time to view either of these properties with our agent?"
        }
      ],
      outcome: "Lead properly qualified and matched with appropriate listings rather than wasting time on an unsuitable property. The AI identified the buyer's true needs and redirected them to better options, increasing the chance of a successful transaction."
    },
    {
      title: "Seller Lead Capture After Hours",
      description: "A potential seller calls on Saturday evening when the real estate office is closed.",
      steps: [
        {
          type: "human" as const,
          text: "Hello, I'm thinking about selling my house and wanted to get an idea of what it might be worth in the current market."
        },
        {
          type: "ai" as const,
          text: "Thank you for reaching out about selling your property. I'd be happy to help you get that information. May I ask for your address so we can look up recent comparable sales in your neighborhood?"
        },
        {
          type: "human" as const,
          text: "I'm at 1578 Willow Drive in Oakwood Hills."
        },
        {
          type: "ai" as const,
          text: "Thank you. And may I ask what updates or renovations you've made to the property in the last 5 years? This helps us provide a more accurate estimate."
        },
        {
          type: "human" as const,
          text: "We've updated the kitchen with new appliances and countertops, and we replaced the roof last year."
        },
        {
          type: "ai" as const,
          text: "Those are significant improvements that can positively impact your home's value. Our lead listing agent, Sarah Johnson, specializes in the Oakwood Hills area and has sold 14 homes there in the past year. She can provide you with a detailed comparative market analysis. Would you prefer she contact you tomorrow, or would you like to schedule a specific time for her to call?"
        },
        {
          type: "human" as const,
          text: "Could she call me tomorrow afternoon? My number is 555-789-1234."
        },
        {
          type: "ai" as const,
          text: "Absolutely. I'll have Sarah call you tomorrow afternoon at 555-789-1234. In the meantime, I'll send you our free home seller's guide via email, which includes information about our marketing approach and tips for maximizing your home's value. Could you share your email address?"
        }
      ],
      outcome: "High-value seller lead captured outside business hours, with key information collected and immediate value provided to the prospect. The agent can follow up already knowing the property details and improvements, making the conversation more productive."
    }
  ],
  testimonial: {
    name: "Sarah Johnson",
    role: "Realtor",
    companyName: "Premium Properties",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2338&q=80",
    quote: "My real estate business is booming since implementing Summit Voice AI. It handles all initial inquiries, pre-qualifies buyers, and only sends me serious prospects. I've closed 11 additional transactions this year that I would have missed while in showings or meetings, that's over $92,000 in extra commission!",
    metrics: [
      { label: "Additional Transactions", value: "42%" },
      { label: "Lead Response Time", value: "<1 min" },
      { label: "Annual ROI", value: "1,540%" }
    ]
  },
  faqs: [
    {
      question: "How does the AI qualify potential buyers?",
      answer: "The AI asks a series of questions designed to determine the buyer's price range, mortgage pre-approval status, timeline for purchase, desired neighborhoods, and must-have features. It ranks leads based on readiness to transact, financial qualification, and alignment with your ideal client profile. For buyers who aren't yet pre-approved, the system can automatically direct them to preferred lenders or your mortgage process resources."
    },
    {
      question: "Can the AI assistant send property details and images to interested buyers?",
      answer: "Yes! When a prospect inquires about specific listings, the AI can instantly send property information, photos, virtual tours, neighborhood data, and school information via text or email. The system can also be configured to follow up automatically with similar listings that match the buyer's criteria, increasing engagement and showing opportunities."
    },
    {
      question: "How does the showing scheduling system work?",
      answer: "The AI integrates with your calendar and showing coordination tools to offer available time slots based on your schedule, seller preferences, and property availability. It can coordinate with current occupants or other listing agents for showing confirmation and automatically sends confirmation and reminder notifications to all parties, eliminating the back-and-forth communication typically required."
    },
    {
      question: "Can the system handle property-specific questions?",
      answer: "Absolutely. The AI is trained on your listing inventory and can answer questions about property features, dimensions, age, materials, utilities, taxes, HOA fees, and more. For questions it can't answer, it collects the prospect's information and specific question for you to follow up on while setting proper expectations about when they'll hear from you."
    },
    {
      question: "How does Summit Voice AI integrate with my existing CRM system?",
      answer: "We offer direct integrations with popular real estate CRMs including Top Producer, Follow Up Boss, Wise Agent, Realvolve, kvCORE, and many others. The system automatically creates new contact records, logs all interactions, attaches call recordings and transcripts, and updates lead status based on conversation outcomes. For specialized CRMs, we offer Zapier integration or API access."
    },
    {
      question: "Can I customize the qualification process for different types of properties?",
      answer: "Yes, you can create different qualification workflows for various property types or price points. For example, luxury listings might have more stringent qualification criteria than starter homes. Investment properties can include questions about desired cap rate or cash flow, while primary residences focus more on lifestyle factors. The system adapts its conversation flow based on the property type and your preferences."
    },
    {
      question: "How does the AI handle sensitive fair housing compliance issues?",
      answer: "The receptionist is set up to stick to objective property features and what the buyer is looking for, and not to ask about protected characteristics. You stay responsible for your own fair housing compliance, and we review the call scripts with you before anything goes live."
    }
  ]
};

export default industry;

import { Car, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/automotive. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Automotive</span>: <span className='text-gradient'>Transform Service Scheduling</span>",
  subheading: "Capture service requests 24/7, schedule appointments efficiently, and boost customer satisfaction",
  icon: <Car className="w-12 h-12" />,
  description: "Dealerships and automotive service centers struggle with phone bottlenecks, missed calls, and inefficient scheduling. Summit Voice AI for Automotive creates a seamless service scheduling experience that handles appointment bookings, recalls, service inquiries, and parts availability, improving customer satisfaction while maximizing service bay utilization.",
  metaTitle: "AI Voice Assistant for Automotive | Service Scheduling Automation | Summit Voice AI",
  metaDescription: "Summit Voice AI transforms automotive service departments by automating appointment scheduling, handling vehicle inquiries, and providing 24/7 customer support for dealerships and repair shops.",
  problems: [
    {
      title: "Service Department Call Bottlenecks",
      description: "Service advisors juggle phone calls while helping in-person customers, creating frustrating wait times and missed calls. During peak hours, hold times average 8+ minutes, driving customers to competitors.",
      statistic: "32% Call Abandonment"
    },
    {
      title: "Inefficient Bay Utilization",
      description: "Poor scheduling practices lead to underutilized service bays during some periods while creating overwhelming backlogs during others. This scheduling inefficiency costs the average dealership over $150,000 annually in lost revenue.",
      statistic: "$150K+ Lost Revenue"
    },
    {
      title: "After-Hours Service Inquiries",
      description: "Many customers can only call about service needs after work hours when service departments are closed. Without 24/7 scheduling options, these customers often seek service elsewhere or delay maintenance.",
      statistic: "28% After-Hours Calls"
    },
    {
      title: "Inconsistent Service Check-In",
      description: "Manual service check-in processes result in inconsistent information gathering, missing customer concerns, and inadequate service history review. This leads to incomplete repairs and customer dissatisfaction.",
      statistic: "23% Incomplete Repairs"
    },
    {
      title: "Poor Customer Communication",
      description: "Service advisors struggle to provide timely updates on vehicle status, resulting in anxious customers making repeated follow-up calls that further congest phone lines and distract from service operations.",
      statistic: "41% Follow-up Calls"
    }
  ],
  benefits: [
    "24/7 service scheduling that optimizes bay utilization based on service type, technician skills, and parts availability",
    "Comprehensive pre-visit information collection that improves service preparation and first-time fix rates",
    "Automated appointment confirmation and reminder system that reduces no-shows by up to 30%",
    "Vehicle service history access that provides customers with maintenance records and recommendations",
    "Recall notification and scheduling services that improve completion rates and customer safety",
    "Seamless integration with DMS systems like CDK, Reynolds & Reynolds, and Dealertrack",
    "Automated status updates that keep customers informed throughout the service process"
  ],
  comparisons: [
    { feature: "24/7 Scheduling", traditional: false, voiceAI: true },
    { feature: "Zero Hold Times", traditional: false, voiceAI: true },
    { feature: "Multi-Call Handling", traditional: false, voiceAI: true },
    { feature: "Pre-Visit Information", traditional: false, voiceAI: true },
    { feature: "Consistent Experience", traditional: false, voiceAI: true },
    { feature: "Complex Diagnosis", traditional: true, voiceAI: false },
    { feature: "Parts Cross-Reference", traditional: true, voiceAI: true }
  ],
  costs: {
    yearly: [
      { 
        title: "Service Advisor",
        human: "$55,000",
        ai: "$6,000",
        icon: <DollarSign className="h-4 w-4" />
      },
      { 
        title: "Benefits & Taxes",
        human: "$16,500",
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
        title: "Lost Service Revenue",
        human: "$150,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Turnover Costs",
        human: "$11,000",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$706,500",
      ai: "$18,000"
    },
    fiveYear: {
      human: "$1,177,500",
      ai: "$30,000"
    }
  },
  useCases: [
    {
      title: "Routine Maintenance Scheduling",
      description: "A customer needs to schedule their 30,000-mile service during business hours but faces long hold times.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, I need to schedule my 30,000 mile service for my Toyota Camry."
        },
        {
          type: "ai" as const,
          text: "I'd be happy to help you schedule your 30,000 mile service. May I have your name and phone number to locate your vehicle information?"
        },
        {
          type: "human" as const,
          text: "This is Michael Brown, 555-123-7890."
        },
        {
          type: "ai" as const,
          text: "Thank you, Mr. Brown. I see you have a 2020 Toyota Camry with us. For the 30,000 mile service, our factory-recommended maintenance includes oil and filter change, tire rotation, brake inspection, and multiple-point inspection. This typically takes about 2 hours. Would you like to add any additional services like cabin air filter replacement or brake fluid flush?"
        },
        {
          type: "human" as const,
          text: "Yes, let's do the cabin air filter too. How much will all this cost?"
        },
        {
          type: "ai" as const,
          text: "The 30,000 mile service package for your Camry is $189.95, and the cabin air filter replacement is an additional $59.95. Your total estimated cost would be $249.90 plus tax. We have appointments available this Thursday at 10 AM, Friday at 2 PM, or next Monday at 9 AM. Which would you prefer?"
        },
        {
          type: "human" as const,
          text: "Thursday at 10 AM works best for me."
        },
        {
          type: "ai" as const,
          text: "Perfect. I've scheduled your 30,000 mile service with cabin air filter replacement for this Thursday at 10 AM. Would you like our courtesy shuttle service or would you prefer to wait in our customer lounge?"
        }
      ],
      outcome: "Service appointment efficiently scheduled with additional service upsell, proper time allocation, and transportation needs identified. Customer avoids hold times while service advisor focuses on in-person customers."
    },
    {
      title: "After-Hours Emergency Repair",
      description: "A customer experiences a check engine light and strange noise after the service department has closed.",
      steps: [
        {
          type: "human" as const,
          text: "My check engine light just came on and my car is making a weird rattling sound. I need to get it looked at right away."
        },
        {
          type: "ai" as const,
          text: "I understand this is concerning. I can help you schedule a diagnostic appointment. First, is your vehicle still drivable, or do you need roadside assistance?"
        },
        {
          type: "human" as const,
          text: "It's drivable but making strange noises when accelerating."
        },
        {
          type: "ai" as const,
          text: "If you're experiencing unusual noises with a check engine light, it's best to limit driving until a technician can examine it. We have an emergency diagnostic slot available tomorrow morning at 8 AM when our service department opens. Would you like me to reserve this for you?"
        },
        {
          type: "human" as const,
          text: "Yes, please. I need this fixed as soon as possible."
        },
        {
          type: "ai" as const,
          text: "I've reserved our first emergency diagnostic slot for tomorrow at 8 AM. May I have your name, phone number, and the vehicle information so I can create your appointment?"
        },
        {
          type: "human" as const,
          text: "Jennifer Garcia, 555-987-6543. It's a 2019 Honda Accord."
        },
        {
          type: "ai" as const,
          text: "Thank you, Ms. Garcia. I've scheduled your 2019 Honda Accord for an emergency diagnostic tomorrow at 8 AM. Our diagnostic fee is $129, which will be applied to any repairs you authorize. If you arrive a few minutes early, that will help us get started promptly. You'll receive a text confirmation with instructions for our early drop-off procedure. Is there anything else you need assistance with tonight?"
        }
      ],
      outcome: "Urgent vehicle issue captured after hours and scheduled for the first available emergency slot, preventing the customer from seeking service elsewhere. Clear expectations set regarding diagnostic fees and procedures."
    }
  ],
  testimonial: {
    name: "Robert Turner",
    role: "Service Manager",
    companyName: "Precision Auto Care",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    quote: "Our dealership service department has increased appointment bookings by 35% and virtually eliminated no-shows with Summit Voice AI. Our service advisors now spend quality time with customers instead of juggling phones, and our CSI scores have improved by 23 points since implementation.",
    metrics: [
      { label: "Increase in Appointments", value: "35%" },
      { label: "Reduction in No-Shows", value: "28%" },
      { label: "CSI Score Improvement", value: "+23 pts" }
    ]
  },
  faqs: [
    {
      question: "How does the AI handle technical vehicle questions?",
      answer: "The AI is trained on comprehensive automotive service information including maintenance schedules, common diagnostic symptoms, and recall information for major brands. It can answer general questions about maintenance intervals, service procedures, and estimated repair times. For highly technical questions requiring diagnostic expertise, the system collects vehicle symptoms in a structured format and creates detailed notes for your technicians to review."
    },
    {
      question: "Can Summit Voice AI integrate with our DMS system?",
      answer: "Yes, we offer direct integrations with major Dealer Management Systems including CDK Global, Reynolds & Reynolds, Dealertrack, PBS, Auto/Mate, and others. These integrations allow the AI to access customer records, vehicle service history, parts inventory, technician availability, and open service bays for accurate scheduling. All interactions are automatically logged in your DMS for seamless record-keeping."
    },
    {
      question: "How does the system optimize service bay utilization?",
      answer: "Our intelligent scheduling algorithm considers multiple factors: service type and duration, technician specialization and certification, parts availability, and customer preference. It analyzes historical service time data to improve duration estimates and distributes appointment types throughout the day to maximize efficiency. The system continuously learns from actual service times to refine its scheduling accuracy."
    },
    {
      question: "Can the AI help with recall campaigns?",
      answer: "Absolutely. The system can proactively identify vehicles with open recalls during any customer interaction, notify owners about safety recalls, and help schedule recall service. For dedicated recall campaigns, the AI can conduct outbound calls to affected customers, explain the recall, and schedule service visits, dramatically improving your recall completion rates and customer safety."
    },
    {
      question: "How does the system handle warranty vs. non-warranty work?",
      answer: "The AI can distinguish between warranty and non-warranty service requests based on vehicle age, mileage, and service type. For warranty work, it collects additional documentation requirements and sets appropriate expectations regarding manufacturer coverage. For non-warranty work, the system can provide transparent pricing estimates and facilitate service contract verification when applicable."
    },
    {
      question: "Can Summit Voice AI provide service status updates to customers?",
      answer: "Yes, the system can provide automated service status updates via the customer's preferred communication channel (text, email, or phone). When integrated with your DMS, it can inform customers when their vehicle enters service, when diagnosis is complete (including findings), when parts are ordered, and when the vehicle is ready for pickup. This proactive communication dramatically reduces inbound status inquiry calls."
    },
    {
      question: "How does the system handle parts availability questions?",
      answer: "When integrated with your parts inventory system, the AI can check real-time parts availability for common maintenance items and accessories. For special order parts, it can provide estimated arrival times based on your vendor relationships and parts ordering schedules. The system can also facilitate parts reservations for upcoming service appointments to ensure availability."
    }
  ]
};

export default industry;

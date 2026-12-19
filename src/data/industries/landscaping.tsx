import { Scissors, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/landscaping. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Landscaping & Outdoor Services</span>: <span className='text-gradient'>Never Miss a Service Opportunity</span>",
  subheading: "Capture inquiries 24/7, schedule estimates, and manage seasonal demand while you're on job sites",
  icon: <Scissors className="w-12 h-12" />,
  description: "Landscaping and outdoor service providers face unique challenges with weather dependence, seasonal demand patterns, and communication while working on job sites. Summit Voice AI for Landscaping handles service inquiries, schedules estimates, manages weather rescheduling, and ensures no new business opportunity is missed while your team is focused on current projects.",
  metaTitle: "AI Voice Assistant for Landscaping & Outdoor Services | Summit Voice AI",
  metaDescription: "Summit Voice AI helps landscapers and outdoor service providers capture inquiries 24/7, schedule estimates, and manage seasonal demand fluctuations while maximizing crew productivity.",
  problems: [
    {
      title: "Missed Service Opportunities",
      description: "Landscapers and outdoor service providers often miss calls while operating equipment or focused on job sites. Each missed inquiry represents potential lost revenue, especially during peak seasonal demand periods.",
      statistic: "42% Missed Calls"
    },
    {
      title: "Seasonal Demand Bottlenecks",
      description: "Businesses face overwhelming call volumes during seasonal transitions (spring startup, fall cleanup) that exceed their capacity to respond promptly, resulting in potential customers moving to competitors.",
      statistic: "280% Spring Call Spike"
    },
    {
      title: "Weather Rescheduling Chaos",
      description: "Unpredictable weather events force rapid schedule changes that create communication bottlenecks, as staff struggles to contact all affected customers while reorganizing crew assignments.",
      statistic: "18 Hours/Month Rescheduling"
    },
    {
      title: "Inefficient Estimate Scheduling",
      description: "Unoptimized routing for estimates and consultations results in excessive drive time between appointments, reducing the number of potential new clients that can be seen weekly.",
      statistic: "40% Time Driving"
    },
    {
      title: "Inconsistent Service Scoping",
      description: "Without standardized information collection for different service types, crews often arrive at jobs with incomplete understanding of requirements, leading to project complications and customer dissatisfaction.",
      statistic: "31% Scope Changes"
    }
  ],
  benefits: [
    "24/7 inquiry handling that captures detailed service requirements even during your busiest seasons",
    "Intelligent estimate scheduling that groups appointments geographically to minimize drive time",
    "Automated weather monitoring and rescheduling communication that maintains customer satisfaction during disruptions",
    "Service-specific information collection that ensures crews arrive fully prepared with proper equipment",
    "Seasonal service enrollment and renewal management that maximizes recurring revenue",
    "Seamless integration with field service management software like LMN, Jobber, and HindSite",
    "Reputation management that solicits reviews after successful project completions"
  ],
  comparisons: [
    { feature: "24/7 Availability", traditional: false, voiceAI: true },
    { feature: "Geographic Scheduling", traditional: false, voiceAI: true },
    { feature: "Weather Rescheduling", traditional: false, voiceAI: true },
    { feature: "Service Area Verification", traditional: false, voiceAI: true },
    { feature: "Detailed Service Scoping", traditional: true, voiceAI: true },
    { feature: "Complex Design Consultation", traditional: true, voiceAI: false },
    { feature: "Plant Identification", traditional: true, voiceAI: false }
  ],
  costs: {
    yearly: [
      { 
        title: "Office Manager",
        human: "$42,000",
        ai: "$6,000",
        icon: <DollarSign className="h-4 w-4" />
      },
      { 
        title: "Benefits & Taxes",
        human: "$12,600",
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
        title: "Lost Business Opportunities",
        human: "$58,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Inefficient Routing",
        human: "$24,000",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$415,800",
      ai: "$18,000"
    },
    fiveYear: {
      human: "$693,000",
      ai: "$30,000"
    }
  },
  useCases: [
    {
      title: "New Service Estimate Scheduling",
      description: "A homeowner calls about comprehensive landscaping services for their new property while all crews and managers are on job sites.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, we just bought a new home and need help with landscaping the entire yard. It's basically a blank slate right now."
        },
        {
          type: "ai" as const,
          text: "Congratulations on your new home! We'd be happy to help with your landscaping project. To make sure we schedule the right type of consultation, could you tell me a bit more about what you're envisioning? Are you looking for a complete design with installation, or mainly maintenance services?"
        },
        {
          type: "human" as const,
          text: "We need a full design and installation. We're thinking about an irrigation system, new lawn, trees, flower beds, and maybe a small patio area."
        },
        {
          type: "ai" as const,
          text: "That sounds like an exciting project. For comprehensive design and installation work like you're describing, we'll need to schedule an on-site consultation with one of our landscape designers. They'll discuss your vision, assess the property, and provide a detailed proposal. Before we check availability, could I confirm your address to verify you're within our service area?"
        },
        {
          type: "human" as const,
          text: "We're at 1534 Oakridge Lane in Greenville."
        },
        {
          type: "ai" as const,
          text: "Thank you. I've confirmed that your address is within our service area. Our landscape designer, Michael, has availability for on-site consultations this Thursday at 10 AM or Friday at 2 PM. These consultations typically take about 60-90 minutes. Would either of those times work for you?"
        },
        {
          type: "human" as const,
          text: "Friday at 2 PM would be perfect."
        },
        {
          type: "ai" as const,
          text: "Great! I've scheduled your landscape design consultation for Friday at 2 PM with Michael. To help him prepare for your consultation, could you share any specific design preferences or priority areas for your project? Also, do you have a target budget range for this project?"
        }
      ],
      outcome: "High-value design and installation opportunity captured without interrupting crews or managers on active job sites. Proper service type identified, address verified within service area, and consultation scheduled with geographic efficiency."
    },
    {
      title: "Weather-Related Rescheduling",
      description: "A forecasted severe storm requires rapid rescheduling of multiple lawn maintenance appointments.",
      steps: [
        {
          type: "ai" as const,
          text: "Hello, this is Green Horizons Landscaping calling about your scheduled lawn service for tomorrow, May 15th. I'm reaching out because the weather forecast shows severe thunderstorms tomorrow afternoon, which would prevent us from completing your service as planned. Would you prefer to reschedule for Thursday, May 16th, or Monday, May 19th instead?"
        },
        {
          type: "human" as const,
          text: "Thursday would be better for me. What time will you be coming?"
        },
        {
          type: "ai" as const,
          text: "Thank you for your flexibility. I've rescheduled your lawn service for Thursday, May 16th. Our crew is expected to arrive between 1:00 PM and 3:00 PM. You don't need to be home for the service, but please ensure gates are unlocked and pets are secured. Would you like to receive a text notification when the crew is on their way?"
        },
        {
          type: "human" as const,
          text: "Yes, a text would be helpful. Also, could you ask them to pay special attention to the edges along the driveway? They were missed last time."
        },
        {
          type: "ai" as const,
          text: "I've noted your request about the driveway edges and added it to the service notes for Thursday's visit. Our crew will make sure to give those areas special attention. You'll receive a text notification when they're on their way. Is there anything else you need regarding this rescheduling?"
        },
        {
          type: "human" as const,
          text: "No, that's all. Thanks for the heads-up about the weather."
        },
        {
          type: "ai" as const,
          text: "You're welcome. We appreciate your understanding about the weather-related change. Your updated service confirmation has been sent to your email. If the forecast changes or if you need anything else before Thursday, please don't hesitate to call us back. Have a great day!"
        }
      ],
      outcome: "Weather disruption handled proactively with minimal customer inconvenience. Client preferences captured and service notes updated to address previous concerns, turning a potential negative experience into a positive customer service interaction."
    }
  ],
  testimonial: {
    name: "Jason Miller",
    role: "Owner",
    companyName: "Green Horizons Landscaping",
    image: "https://images.unsplash.com/photo-1578774296842-c45e472b3028?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    quote: "During spring rush, we used to miss dozens of calls while crews were on job sites. With Summit Voice AI, we've captured 100% of incoming inquiries, increased our estimate conversion rate by 34%, and grown our maintenance contract business by over $195,000 this year alone. The system paid for itself in the first month.",
    metrics: [
      { label: "Increase in New Clients", value: "46%" },
      { label: "Revenue Growth", value: "$195K" },
      { label: "Time Saved Weekly", value: "22 hrs" }
    ]
  },
  faqs: [
    {
      question: "How does the AI handle different types of landscaping services?",
      answer: "The system is configured with customized conversation flows for different service categories including maintenance (mowing, trimming, cleanup), installations (plants, trees, sod), hardscaping (patios, walkways, retaining walls), irrigation, design services, and specialty services like tree removal. Each flow collects the specific information needed for that service type, ensuring accurate estimates and proper crew preparation. The AI can even handle complex combinations of services for comprehensive projects."
    },
    {
      question: "Can Summit Voice AI verify if an address is within our service area?",
      answer: "Absolutely. The system integrates with mapping services to verify addresses against your defined service boundaries. You can set up different service areas for different types of work (e.g., maintenance within 15 miles, installations within 25 miles), and the AI will automatically check each inquiry against these parameters. For addresses outside your service area, the system can provide a courteous explanation and alternative options if you have partner companies you refer to."
    },
    {
      question: "How does the weather rescheduling system work?",
      answer: "Our weather monitoring integration continuously checks forecasts for your service area. When adverse conditions are predicted that would affect scheduled work, the system proactively reaches out to affected customers via their preferred communication method (call, text, email) with rescheduling options. It manages all customer responses, updates your scheduling system, and reorganizes crew assignments to optimize productivity during weather disruptions."
    },
    {
      question: "Can the AI handle seasonal service enrollment and renewals?",
      answer: "Yes, the system excels at seasonal transitions and contract renewals. It can conduct outbound campaigns for spring cleanup, fall services, snow removal contracts, or other seasonal offerings. For existing clients, it handles renewal conversations, service adjustments, and upsell opportunities. The system can also manage early bird discounts, tiered pricing, or other promotional strategies for seasonal service enrollments."
    },
    {
      question: "How does Summit Voice AI integrate with field service management software?",
      answer: "We offer direct integrations with popular field service platforms including LMN, Jobber, ServiceTitan, HindSite, Real Green, and others. These integrations allow the AI to access customer records, create new leads, schedule estimates and services, route notifications to the right team members, and update job statuses. All customer interactions are automatically logged in your system for seamless record-keeping and follow-up."
    },
    {
      question: "Can the system handle plant-specific questions or landscaping design advice?",
      answer: "The AI can provide basic information about common plants, trees, and landscape features based on a knowledge base you provide. For technical questions requiring horticultural expertise or design advice, the system collects the customer's specific questions and requirements, then routes these to your appropriate specialist. The focus is on gathering quality information to prepare your experts rather than attempting to replace their specialized knowledge."
    },
    {
      question: "How does the estimate scheduling optimize for geographic efficiency?",
      answer: "Our intelligent scheduling algorithm groups consultation appointments by geographic zones on specific days, dramatically reducing travel time between estimates. You can customize geographic zones, available time slots for each zone, and buffer times between appointments. The system considers appointment types, estimated consultation duration, and even typical traffic patterns to create the most efficient routing possible for your sales team."
    }
  ]
};

export default industry;

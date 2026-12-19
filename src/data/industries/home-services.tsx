import { Wrench, DollarSign, Users, Clock, BarChart } from 'lucide-react';

// Copy for /industries/home-services. One file per industry, so a visitor downloads only the page they opened.
// The loaders and the shared type are in ./index.ts.
const industry = {
  title: "<span className='text-gradient'>AI Voice Assistant</span> for <span className='text-white'>Home Services</span>: <span className='text-gradient'>Never Miss Another Call</span>",
  subheading: "Transform how your service business handles calls, schedules appointments, and captures emergency jobs 24/7",
  icon: <Wrench className="w-12 h-12" />,
  description: "Home service businesses face unique communication challenges with technicians in the field and a constant stream of urgent service requests. Summit Voice AI for Home Services gives plumbers, electricians, HVAC specialists and other contractors a sophisticated AI receptionist that handles calls, qualifies leads, and schedules appointments around the clock.",
  metaTitle: "AI Voice Assistant for Home Services | 24/7 Call Management | Summit Voice AI",
  metaDescription: "Never miss another service call! Summit Voice AI handles emergency requests, schedules appointments, and qualifies leads 24/7 for plumbers, HVAC, electricians, and contractors.",
  problems: [
    {
      title: "Missed Emergency Service Calls After Hours",
      description: "Emergency calls happen at all hours, but most home service businesses can't afford 24/7 phone coverage. Each missed emergency call represents a significant loss in potential revenue and customer loyalty.",
      statistic: "40% After Hours"
    },
    {
      title: "Scheduling Inefficiencies",
      description: "Technicians in the field have limited ability to answer calls, creating scheduling conflicts and communication gaps. This leads to unnecessary drive time, missed appointments, and customer frustration.",
      statistic: "2.3hrs Lost Daily"
    },
    {
      title: "Lead Response Delays",
      description: "When customers with urgent needs can't reach your business immediately, they quickly move on to competitors. The industry average response time of 8+ hours is far too slow for emergency situations.",
      statistic: "67% Call Competitors"
    },
    {
      title: "High Cost of After-Hours Answering Services",
      description: "Traditional answering services charge per minute and often lack the ability to properly qualify leads or schedule appointments. Most provide only message-taking, delaying actual service resolution.",
      statistic: "$3-5 Per Call"
    },
    {
      title: "Inconsistent Customer Experience",
      description: "When different people answer calls throughout the day, the customer experience varies widely in quality and information accuracy. This inconsistency damages your brand reputation and service reliability.",
      statistic: "28% Satisfaction Drop"
    }
  ],
  benefits: [
    "24/7/365 response to emergency service calls with intelligent prioritization based on urgency",
    "Advanced scheduling that considers technician location, availability, and expertise to minimize drive time",
    "Automated appointment confirmation and reminder system that reduces no-shows by up to 35%",
    "Pre-visit information collection that helps technicians arrive prepared with the right equipment and parts",
    "Intelligent lead qualification that ensures high-value emergency calls receive priority attention",
    "Seamless integration with popular field service management software",
    "Call recording and transcription for quality assurance and training purposes"
  ],
  comparisons: [
    { feature: "24/7 Availability", traditional: false, voiceAI: true },
    { feature: "Zero Hold Times", traditional: false, voiceAI: true },
    { feature: "Simultaneous Call Handling", traditional: false, voiceAI: true },
    { feature: "Emergency Prioritization", traditional: false, voiceAI: true },
    { feature: "Intelligent Scheduling", traditional: false, voiceAI: true },
    { feature: "Customer Information Storage", traditional: true, voiceAI: true },
    { feature: "Detailed Service Records", traditional: true, voiceAI: true }
  ],
  costs: {
    yearly: [
      { 
        title: "Base Salary",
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
        human: "$2,500",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "After-Hours Service",
        human: "$18,000",
        ai: "$0",
        icon: <Clock className="h-4 w-4" />
      },
      { 
        title: "Turnover Costs",
        human: "$8,400",
        ai: "$0",
        icon: <BarChart className="h-4 w-4" />
      }
    ],
    threeYear: {
      human: "$249,500",
      ai: "$18,000"
    },
    fiveYear: {
      human: "$416,000",
      ai: "$30,000"
    }
  },
  useCases: [
    {
      title: "Emergency Service Call Handling",
      description: "A homeowner discovers a major water leak at 2 AM and needs immediate assistance from a plumber.",
      steps: [
        {
          type: "human" as const,
          text: "Hello, I have water pouring from my ceiling! I need a plumber right away!"
        },
        {
          type: "ai" as const,
          text: "I understand this is an emergency situation. I'll help you right away. First, do you know where your main water shutoff valve is located?"
        },
        {
          type: "human" as const,
          text: "Yes, I've already shut off the main water valve, but there's still water dripping."
        },
        {
          type: "ai" as const,
          text: "Good thinking. I'll need to collect some information to dispatch an emergency plumber. What's your name and address?"
        },
        {
          type: "human" as const,
          text: "Michael Thompson, 1435 Oak Street, Apartment 3B."
        },
        {
          type: "ai" as const,
          text: "Thank you, Michael. And is there a phone number where our plumber can reach you?"
        },
        {
          type: "human" as const,
          text: "Yes, it's 555-123-4567."
        },
        {
          type: "ai" as const,
          text: "I've submitted your emergency request, and I'm notifying our on-call plumber right now. Based on your location, technician Dave Miller can be at your address within approximately 30-45 minutes. Would you like me to send you his profile and tracking information via text message?"
        }
      ],
      outcome: "Emergency service dispatched within minutes, with automated updates to the customer. The business captures a $950 emergency service call that would have been lost to a competitor."
    },
    {
      title: "Routine Maintenance Scheduling",
      description: "A customer wants to schedule their annual HVAC maintenance service during business hours.",
      steps: [
        {
          type: "human" as const,
          text: "Hi, I need to schedule my annual AC maintenance service."
        },
        {
          type: "ai" as const,
          text: "I'd be happy to help you schedule your annual AC maintenance. May I have your name and address to locate your account?"
        },
        {
          type: "human" as const,
          text: "Sarah Johnson, 742 Evergreen Terrace."
        },
        {
          type: "ai" as const,
          text: "Thank you, Sarah. I've found your account. I see you have a Carrier central air system that was last serviced in June of last year. Is this the unit you'd like serviced?"
        },
        {
          type: "human" as const,
          text: "Yes, that's correct."
        },
        {
          type: "ai" as const,
          text: "Great. Our technicians are available next Tuesday at 9 AM, Wednesday at 1 PM, or Thursday at 3 PM. Do any of these times work for you?"
        },
        {
          type: "human" as const,
          text: "Tuesday at 9 AM would be perfect."
        },
        {
          type: "ai" as const,
          text: "I've scheduled your AC maintenance for Tuesday at 9 AM. You'll receive a confirmation email shortly with details about your appointment, including the maintenance checklist. We'll also send you a reminder the day before. Is there anything specific you'd like the technician to check during the maintenance?"
        }
      ],
      outcome: "Appointment efficiently scheduled without taking up staff time, with all relevant customer history immediately available to both the AI and the assigned technician."
    }
  ],
  testimonial: {
    name: "Robert Turner",
    role: "Owner",
    companyName: "Turner Plumbing & Heating",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
    quote: "Our HVAC company was missing at least 5 emergency calls per day after hours. With Summit Voice AI, we're capturing those high-value service calls and have increased revenue by 38% in just two months. The system paid for itself in the first week.",
    metrics: [
      { label: "Increase in Revenue", value: "38%" },
      { label: "Emergency Calls Captured", value: "100%" },
      { label: "Monthly ROI", value: "840%" }
    ]
  },
  faqs: [
    {
      question: "How quickly can the AI receptionist dispatch emergency service calls?",
      answer: "Our AI receptionist dispatches emergency service calls within 60 seconds of the call ending. It immediately notifies your on-call technician through your preferred communication channel (text, app notification, or email). For urgent situations, the system can be configured to escalate using multiple notification methods to ensure the fastest possible response time."
    },
    {
      question: "Can Summit Voice AI integrate with our existing field service management software?",
      answer: "Yes, we offer seamless integration with all major field service management platforms including ServiceTitan, housecall Pro, Service Fusion, Jobber, and many others. Our integration capabilities allow for two-way sync of appointment data, customer information, and service history. We also offer a REST API for custom integrations with proprietary systems."
    },
    {
      question: "How does the AI prioritize emergency versus routine service calls?",
      answer: "The AI uses natural language processing to identify emergency keywords and contextual clues in the conversation. It's trained to recognize urgent situations like water leaks, gas smells, electrical failures, and HVAC emergencies. These calls are flagged with high priority and routed according to your customized escalation protocols while routine service requests are scheduled based on your standard availability parameters."
    },
    {
      question: "Can the AI handle specific questions about our service pricing?",
      answer: "Yes, the AI can be trained with your specific pricing information for common services. For more complex jobs that require custom quotes, the AI can collect all the necessary information from the customer and notify your team to provide an accurate estimate. You control exactly what pricing information is shared and when the AI should defer to a human for custom quoting."
    },
    {
      question: "What happens if a customer specifically requests to speak with a human?",
      answer: "Customer satisfaction is our priority. If at any point a caller asks to speak with a human representative, the AI can immediately transfer the call to your designated staff member or take a message if after hours. The system is designed to complement your team, not replace the human touch when it's specifically requested or needed."
    },
    {
      question: "How does the scheduling system prevent overbooking or scheduling conflicts?",
      answer: "Our AI integrates with your actual scheduling system in real-time, ensuring it always has the most current availability information. It considers technician specialties, service zones, job duration estimates, and travel time between appointments to optimize scheduling. The system also maintains buffer times between appointments based on your preferences to accommodate jobs that may run longer than expected."
    },
    {
      question: "Can Summit Voice AI help with follow-up and customer satisfaction surveys?",
      answer: "Absolutely! The system can automatically follow up after service appointments with satisfaction surveys via text or email. It can also schedule routine maintenance reminders and seasonal service promotions. All customer feedback is logged, categorized, and flagged if immediate attention is needed, helping you maintain high customer satisfaction and address any issues promptly."
    }
  ]
};

export default industry;

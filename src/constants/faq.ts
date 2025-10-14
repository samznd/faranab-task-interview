export interface FaqItem {
    id: string;
    question: string;
    answer: string;
  }
  
  export const faqItems: FaqItem[] = [
    {
      id: "whats-the-insured",
      question: "What's the insured?",
      answer:
        "Our insurance specialists evaluate your project at onboarding, verify policy requirements with all stakeholders, and share coverage documentation before any work begins. That way, everyone has clarity on liability and response plans from day one.",
    },
    {
      id: "payment-and-pricing",
      question: "What are the payment & pricing?",
      answer:
        "Timelines vary depending on the scope, but we provide detailed schedules during the planning phase to ensure transparency. We offer free initial consultations and detailed cost estimates tailored to your project needs.",
    },
    {
      id: "project-materials",
      question: "What materials use in your projects?",
      answer:
        "We specify materials based on performance, sustainability, and budget. Every package includes manufacturer certifications, maintenance guidelines, and lifecycle cost comparisons so you can make confident selections.",
    },
    {
      id: "large-scale-management",
      question: "Can you manage large-scale?",
      answer:
        "Yes. Dedicated project leads coordinate subcontractors, logistics, and compliance across multi-site or multi-phase programs. Weekly updates keep your team informed without getting buried in operational detail.",
    },
    {
      id: "construction-duration",
      question: "How long does a typical construction project take?",
      answer:
        "Most projects range from eight to fourteen weeks. During kickoff we build a critical-path schedule, factor in permitting buffers, and share milestone checkpoints so you understand progress at a glance.",
    },
    {
      id: "safety-assurance",
      question: "How do you ensure safety?",
      answer:
        "Safety starts with proactive planning. Crews complete daily briefings, site-specific training, and equipment inspections. Independent auditors review high-risk activities so standards stay consistent throughout the build.",
    },
  ];
  
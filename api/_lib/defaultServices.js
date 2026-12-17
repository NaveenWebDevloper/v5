// Default service catalogue used to seed a fresh MongoDB database.
// Existing services keep their dedicated pages via `detailLink`; services
// without a detailLink render the generated /services/:slug page.

export const DEFAULT_SERVICES = [
  {
    name: 'AI Services',
    slug: 'ai-services',
    cardTitle: 'Accelerate Digital Transformation with Artificial Intelligence',
    shortDescription: 'Generative AI, intelligent automation, machine learning and enterprise AI integration.',
    heroTitlePrefix: 'Transforming businesses through',
    heroAccent: 'intelligent AI solutions',
    heroLead:
      'At V5 Tech, we help organizations harness the power of Artificial Intelligence, Generative AI, and intelligent automation to accelerate digital transformation, optimize operations, and unlock new growth opportunities.',
    icon: 'sparkles',
    tags: [
      'Generative AI',
      'Agentic AI',
      'Machine Learning',
      'AI Automation',
      'AI Consulting',
      'Enterprise AI Solutions'
    ],
    features: [
      {
        title: 'Generative AI Solutions',
        description:
          'Enterprise generative AI applications, LLMs, RAG solutions, chatbots, custom copilots and knowledge assistants.'
      },
      {
        title: 'AI Agents & Intelligent Automation',
        description:
          'Agentic workflows, intelligent document processing, business process automation and CRM/ERP integration.'
      },
      {
        title: 'Machine Learning & Predictive Analytics',
        description:
          'Custom models, forecasting, customer behaviour analysis, fraud detection and recommendation engines.'
      },
      {
        title: 'AI Application Development',
        description:
          'Secure AI web and mobile applications, APIs, NLP, computer vision and application modernization.'
      },
      {
        title: 'Enterprise AI Integration',
        description:
          'Cloud AI, legacy enablement, scalable deployment, performance monitoring and intelligent workflows.'
      },
      {
        title: 'AI Consulting & Strategy',
        description:
          'Readiness assessments, use-case identification, PoCs, architecture, governance and implementation roadmaps.'
      }
    ],
    detailLink: '/ai-services',
    displayOrder: 1,
    featured: true,
    isActive: true
  },
  {
    name: 'Cybersecurity Services',
    slug: 'cybersecurity',
    cardTitle: 'Protect Your Digital Assets. Strengthen Your Cyber Resilience.',
    shortDescription: 'VAPT, cloud security, SOC/SIEM, IAM, DevSecOps and GRC advisory.',
    heroTitlePrefix: 'Protecting digital enterprises.',
    heroAccent: 'Securing business continuity.',
    heroLead:
      'At V5 Tech, we help organizations strengthen their security posture through proactive cybersecurity strategies, risk assessments, security engineering, and ongoing protection services.',
    icon: 'shield',
    tags: [
      'Cybersecurity Consulting',
      'VAPT',
      'Cloud Security',
      'SOC & SIEM',
      'IAM',
      'DevSecOps',
      'GRC'
    ],
    features: [
      {
        title: 'Consulting & Risk Assessment',
        description:
          'Risk assessments, security posture reviews, architecture consulting and cybersecurity roadmaps.'
      },
      {
        title: 'VAPT & Penetration Testing',
        description:
          'Network, web application, API, mobile and infrastructure testing with remediation guidance.'
      },
      {
        title: 'Security Operations & Monitoring',
        description:
          'SOC advisory, SIEM, threat detection, incident investigation and response planning.'
      },
      {
        title: 'Cloud Security Services',
        description:
          'AWS, Azure and Google Cloud assessments, architecture, configuration reviews and workload protection.'
      },
      {
        title: 'Identity & Access Management',
        description:
          'IAM, PAM, MFA, SSO, RBAC, identity governance and Zero Trust architecture.'
      },
      {
        title: 'Application Security & DevSecOps',
        description:
          'Secure SDLC, SAST/DAST, API security, code reviews and CI/CD pipeline security.'
      },
      {
        title: 'Governance, Risk & Compliance',
        description:
          'ISO 27001, NIST, SOC 2, GDPR and PCI DSS readiness with policy and audit support.'
      },
      {
        title: 'Incident Response & Resilience',
        description:
          'Incident readiness, business continuity, disaster recovery and ransomware preparedness.'
      }
    ],
    detailLink: '/cybersecurity',
    displayOrder: 2,
    featured: true,
    isActive: true
  },
  {
    name: 'IT Consulting',
    slug: 'it-consulting',
    cardTitle: '',
    shortDescription: 'Strategy, digital transformation, cloud solutions and cybersecurity advisory.',
    heroTitlePrefix: 'Strategic technology',
    heroAccent: 'built to scale',
    heroLead:
      'Transform your business with strategic IT consulting that helps you navigate the digital landscape, modernize legacy systems, and optimize technology investments.',
    icon: 'monitor',
    tags: ['Strategy & Planning', 'Digital Transformation', 'Cloud Solutions', 'Cybersecurity'],
    features: [
      {
        title: 'Strategy & Planning',
        description:
          'Technology assessments, architecture roadmaps, vendor evaluation and IT budget planning.'
      },
      {
        title: 'Digital Transformation',
        description:
          'Legacy modernization, workflow automation and enterprise application integration.'
      },
      {
        title: 'Cloud Solutions',
        description:
          'Cloud readiness, migrations, hybrid architecture and cost optimization across AWS, Azure and GCP.'
      },
      {
        title: 'Cybersecurity',
        description:
          'Risk assessments, posture hardening, compliance alignment and proactive monitoring.'
      }
    ],
    detailLink: '/it-consulting',
    displayOrder: 3,
    featured: false,
    isActive: true
  },
  {
    name: 'Staffing Solutions',
    slug: 'staffing',
    cardTitle: '',
    shortDescription: 'Permanent, contract, temporary and executive technology hiring.',
    heroTitlePrefix: 'Connecting global businesses with',
    heroAccent: 'exceptional technology talent',
    heroLead:
      'Find the right people across software development, cloud, data engineering, AI, and cybersecurity with tailored staffing services designed for your organization.',
    icon: 'users',
    tags: ['Permanent Staffing', 'Contract Staffing', 'Temporary Staffing', 'Executive Search'],
    features: [
      {
        title: 'Permanent Staffing',
        description:
          'Screened direct-hire placements for technical capability, domain experience and cultural fit.'
      },
      {
        title: 'Contract Staffing',
        description:
          'Specialists for project sprints, migrations and surges without long-term overhead.'
      },
      {
        title: 'Temporary Staffing',
        description: 'Short-term coverage during leaves, peak workloads and transitional phases.'
      },
      {
        title: 'Executive Search',
        description: 'Targeted search for senior technology leaders and specialized executives.'
      }
    ],
    detailLink: '/staffing',
    displayOrder: 4,
    featured: false,
    isActive: true
  },
  {
    name: 'RPO Services',
    slug: 'rpo',
    cardTitle: '',
    shortDescription: 'End-to-end recruitment process outsourcing with predictable hiring outcomes.',
    heroTitlePrefix: 'Scalable recruitment',
    heroAccent: 'managed end-to-end',
    heroLead:
      'Streamline your recruitment with Recruitment Process Outsourcing. We manage your hiring pipeline so your leaders can focus on core business growth.',
    icon: 'briefcase',
    tags: ['End-to-End Recruitment', 'Talent Mapping', 'Onboarding Solutions'],
    features: [
      {
        title: 'End-to-End Recruitment',
        description:
          'Requisition intake, sourcing, screening, interview coordination and offer management.'
      },
      {
        title: 'Talent Mapping',
        description:
          'Market intelligence, competitor benchmarking and proactive pipelines for critical roles.'
      },
      {
        title: 'Onboarding Solutions',
        description:
          'Pre-boarding, documentation tracking and day-one readiness for better retention.'
      }
    ],
    detailLink: '/rpo',
    displayOrder: 5,
    featured: false,
    isActive: true
  },
  {
    name: 'Payroll Services',
    slug: 'payroll',
    cardTitle: '',
    shortDescription: 'Accurate, compliant pay runs, tax filings and benefits administration.',
    heroTitlePrefix: 'Accurate, compliant',
    heroAccent: 'payroll management',
    heroLead:
      'Simplify payroll management with reliable, compliant, and efficient payroll services that remove administrative burden from your internal teams.',
    icon: 'wallet',
    tags: ['Payroll Processing', 'Tax Compliance', 'Benefits Administration', 'Time & Attendance'],
    features: [
      {
        title: 'Payroll Processing',
        description:
          'Timely pay runs with direct deposit, pay stubs and audit-ready reporting.'
      },
      {
        title: 'Tax Compliance',
        description:
          'Federal, state and local withholdings, filings and year-end forms.'
      },
      {
        title: 'Benefits Administration',
        description: 'Deductions, enrollments and employee benefit records synced to every pay cycle.'
      },
      {
        title: 'Time & Attendance Tracking',
        description: 'Timesheet verification, overtime calculation and leave tracking.'
      }
    ],
    detailLink: '/payroll',
    displayOrder: 6,
    featured: false,
    isActive: true
  }
];

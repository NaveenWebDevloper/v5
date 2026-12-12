export type DesignVersionId = 'studio-bento' | 'kinetic-grid' | 'obsidian-ai' | 'editorial-precision';

export interface DesignSystemSpec {
  id: DesignVersionId;
  code: string;
  name: string;
  referenceNote: string;
  tagline: string;
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  mode: 'light' | 'dark';
  palette: {
    canvas: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    border: string;
  };
  radiusScale: string;
  motionCurve: string;
  keyPatterns: string[];
}

export const DESIGN_SYSTEMS: DesignSystemSpec[] = [
  {
    id: 'studio-bento',
    code: '01',
    name: 'Studio Bento',
    referenceNote: 'Inspired by CodeDale',
    tagline: 'Dashed studio framing, tilted social proof, interactive chat-to-call intake & bento problem/solution grids.',
    displayFont: 'Plus Jakarta Sans',
    bodyFont: 'DM Sans',
    monoFont: 'JetBrains Mono',
    mode: 'light',
    palette: {
      canvas: '#FAFAFB',
      surface: '#FFFFFF',
      ink: '#0F172A',
      muted: '#475569',
      accent: '#2563EB',
      border: '#E2E8F0',
    },
    radiusScale: '16px cards / 12px inner / 999px action CTAs',
    motionCurve: 'cubic-bezier(0.16, 1, 0.3, 1) · 180ms routine',
    keyPatterns: [
      'Floating centered navigation bar with 3-zone top bar discipline',
      'Hero flanked by tilted attributable client quote cards + horizontal showcase strip',
      'Dashed architectural frame enclosing Challenge vs. Solution bento grid',
      'Interactive 3-step Discovery Chat & Calendar Date Picker',
    ],
  },
  {
    id: 'kinetic-grid',
    code: '02',
    name: 'Kinetic Grid',
    referenceNote: 'Inspired by TheDevDale',
    tagline: 'Architectural paper grid, dual-tone sculptural typography, tilted 3D ticker band & interactive scope estimator.',
    displayFont: 'Outfit',
    bodyFont: 'Manrope',
    monoFont: 'IBM Plex Mono',
    mode: 'light',
    palette: {
      canvas: '#FFFFFF',
      surface: '#F8FAFC',
      ink: '#09090B',
      muted: '#64748B',
      accent: '#4F46E5',
      border: '#E2E8F0',
    },
    radiusScale: '20px showcase / 12px controls / hairline 1px grid',
    motionCurve: 'cubic-bezier(0.22, 1, 0.36, 1) · kinetic ticker',
    keyPatterns: [
      'Subtle 64px architectural blueprint grid across bright white canvas',
      'Two-tone display headlines pairing obsidian ink with silver & cobalt accent',
      'Angled kinetic perspective marquee highlighting core engineering & RPO pillars',
      'Interactive Engagement & Team Sizing Calculator with live timeline output',
    ],
  },
  {
    id: 'obsidian-ai',
    code: '03',
    name: 'Obsidian Enterprise',
    referenceNote: 'Executive Dark System',
    tagline: 'Deep obsidian canvas, warm amber precision accents, global hub topology & numbered capability chapters.',
    displayFont: 'Bricolage Grotesque',
    bodyFont: 'Plus Jakarta Sans',
    monoFont: 'JetBrains Mono',
    mode: 'dark',
    palette: {
      canvas: '#09090B',
      surface: '#111114',
      ink: '#F8FAFC',
      muted: '#94A3B8',
      accent: '#F59E0B',
      border: '#27272A',
    },
    radiusScale: '12px structural / 8px crisp controls',
    motionCurve: 'cubic-bezier(0.16, 1, 0.3, 1) · optical dark contrast',
    keyPatterns: [
      'Split-screen hero with interactive 4-Region Delivery Hub inspector (US, IN, UK, AU)',
      'Numbered editorial chapters for IT Consulting, Staffing, RPO & Payroll',
      'Interactive Time-to-Productivity & Cost comparison slider',
      'High-contrast dark surface consultation intake with instant validation',
    ],
  },
  {
    id: 'editorial-precision',
    code: '04',
    name: 'Editorial Precision',
    referenceNote: 'Swiss B2B Modernist',
    tagline: 'Refined editorial serif headlines, 1px hairline Swiss rules, industry capability matrix & office directory.',
    displayFont: 'Fraunces',
    bodyFont: 'Public Sans',
    monoFont: 'IBM Plex Mono',
    mode: 'light',
    palette: {
      canvas: '#F4F5F7',
      surface: '#FFFFFF',
      ink: '#0F172A',
      muted: '#475569',
      accent: '#0284C7',
      border: '#CBD5E1',
    },
    radiusScale: '8px subtle containers / crisp 1px rule dividers',
    motionCurve: 'cubic-bezier(0.16, 1, 0.3, 1) · restrained editorial',
    keyPatterns: [
      'Swiss 12-column hairline grid with Fraunces display typography',
      'Interactive Industry & Practice Matrix with filterable deliverables',
      'Readable Insights & Recruiting Operations journal modal reader',
      'Structured 4-office global directory with one-click copy & direct contact',
    ],
  },
];

export const V5TECH_ASSETS = {
  heroStudio: '/src/assets/images/hero_enterprise_consulting_1797070020798.jpg',
  heroSculpture: '/src/assets/images/hero_ai_neural_architecture_1797070019328.jpg',
  cloudInfra: '/src/assets/images/service_cloud_infrastructure_1797070019278.jpg',
  globalTeam: '/src/assets/images/service_global_team_1797070019534.jpg',
  fintechCase: '/src/assets/images/case_fintech_platform_1797070024559.jpg',
};

export interface V5Service {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  capabilities: string[];
  outcomeMetric: string;
  timeline: string;
  image: string;
}

export const V5_SERVICES: V5Service[] = [
  {
    id: 'it-consulting',
    number: '01',
    title: 'IT Consulting & AI Transformation',
    category: 'Technology Strategy',
    shortDesc: 'Modernize legacy systems, integrate enterprise AI workflows, and align cloud architecture with revenue goals.',
    fullDesc:
      'At V5 Tech Innovations, we treat technology as a direct driver of operational leverage. Our senior architects guide digital transformation, AI/ML deployment, and resilient cloud migration from roadmap through production.',
    capabilities: ['Strategy & Planning', 'Digital Transformation', 'AI & ML Integration', 'Cloud Infrastructure'],
    outcomeMetric: '42% faster release cycles across modernized enterprise stacks',
    timeline: '4–12 week delivery sprints',
    image: V5TECH_ASSETS.cloudInfra,
  },
  {
    id: 'staffing-solutions',
    number: '02',
    title: 'Global Staffing Solutions',
    category: 'Technical Talent',
    shortDesc: 'Secure vetted software engineers, data scientists, and cloud architects across permanent and contract engagements.',
    fullDesc:
      'Our staffing practice connects enterprise teams with rigorously vetted engineering, product, and data specialists across North America, Europe, India, and APAC.',
    capabilities: ['Permanent Staffing', 'Contract Staffing', 'Contract-to-Hire', 'International Talent'],
    outcomeMetric: '11-day average time to vetted shortlist',
    timeline: '72-hour initial candidate slate',
    image: V5TECH_ASSETS.globalTeam,
  },
  {
    id: 'rpo-services',
    number: '03',
    title: 'RPO Services',
    category: 'Recruitment Operations',
    shortDesc: 'Delegate end-to-end technical recruitment pipelines so leadership stays focused on core product execution.',
    fullDesc:
      'Our Recruitment Process Outsourcing (RPO) squads embed directly into your hiring workflow, managing talent mapping, technical screening, and offer orchestration at scale.',
    capabilities: ['End-to-End Recruitment', 'Talent Mapping', 'Technical Vetting', 'Pipeline Analytics'],
    outcomeMetric: '38% reduction in cost-per-hire for scaling teams',
    timeline: 'Dedicated embedded pod in 10 days',
    image: V5TECH_ASSETS.heroStudio,
  },
  {
    id: 'payroll-services',
    number: '04',
    title: 'Global Payroll Services',
    category: 'Workforce Compliance',
    shortDesc: 'Simplify multi-region workforce compensation, tax compliance, and contractor administration under one roof.',
    fullDesc:
      'Eliminate cross-border payroll friction with compliant onboarding, automated pay runs, statutory filings, and consolidated invoicing across US, UK, India, and Australia.',
    capabilities: ['Payroll Processing', 'Payroll Outsourcing', 'Multi-Region Compliance', 'Contractor Onboarding'],
    outcomeMetric: '99.8% on-time compliant multi-country disbursement',
    timeline: '5-day compliant worker onboarding',
    image: V5TECH_ASSETS.fintechCase,
  },
];

export const V5_CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity',
    description: 'We uphold transparent reporting, clear commercial terms, and honest technical counsel on every engagement.',
  },
  {
    number: '02',
    title: 'Innovation',
    description: 'We pair modern AI tooling and cloud-native engineering with proven recruiting operations to build durable advantage.',
  },
  {
    number: '03',
    title: 'Collaboration',
    description: 'We embed alongside your engineering and HR leaders as an accountable partner rather than an external vendor.',
  },
];

export const V5_CHALLENGES = [
  {
    type: 'Challenge',
    title: 'Fragmented Vendor Handoffs',
    description: 'Splitting IT architecture and technical hiring across disconnected agencies creates months of alignment lag.',
    resolution: 'Unified IT consulting + vetted talent delivery under one accountable partner.',
  },
  {
    type: 'Challenge',
    title: 'Slow Technical Hiring Cycles',
    description: 'Unfiltered resume floods drain senior engineering hours while critical product milestones slip.',
    resolution: 'Pre-vetted AI, cloud, and full-stack shortlists delivered in days rather than quarters.',
  },
  {
    type: 'Solution',
    title: 'Legacy Systems Bottlenecking AI',
    description: 'Outdated monoliths and siloed data pipelines prevent teams from shipping reliable automation.',
    resolution: 'Incremental cloud modernization and API-first data architecture with zero downtime.',
  },
  {
    type: 'Challenge',
    title: 'Cross-Border Compliance Friction',
    description: 'Managing multi-country contractor payroll, statutory taxes, and local labor rules slows global expansion.',
    resolution: 'Turnkey payroll processing across USA, India, UK, and Australia.',
  },
  {
    type: 'Solution',
    title: 'Unpredictable Delivery Capacity',
    description: 'Rigid full-time headcount plans cannot flex when product roadmaps accelerate or pivot.',
    resolution: 'Elastic contract-to-hire squads and embedded RPO pods tailored to quarterly demand.',
  },
  {
    type: 'Solution',
    title: 'Misaligned Engineering & Business Goals',
    description: 'Technical roadmaps built in isolation fail to move operational efficiency or revenue metrics.',
    resolution: 'Outcome-anchored architecture sprints paired with transparent milestone tracking.',
  },
];

export const V5_TESTIMONIALS = [
  {
    name: 'Jr Walton',
    role: 'VP of Engineering',
    company: 'NorthStar Financial Systems',
    rating: '5.0',
    quote:
      'Working with V5 Tech has been an absolute pleasure. Their attention to detail and ability to bring our platform vision to life exceeded expectations—delivered on schedule with unmistakable engineering rigor.',
    outcome: 'Shipped cloud migration 3 weeks ahead of schedule',
  },
  {
    name: 'Leonardo Cora',
    role: 'Director of Product',
    company: 'Veridian Logistics',
    rating: '5.0',
    quote:
      'The professionalism and technical depth displayed throughout our engagement was outstanding. They understood our architecture constraints immediately and supplied engineers who elevated the entire product.',
    outcome: 'Scaled 14 senior engineers in 6 weeks',
  },
  {
    name: 'Harper Muhammad',
    role: 'Head of People Operations',
    company: 'Aether Health Tech',
    rating: '5.0',
    quote:
      'From initial talent mapping through global payroll onboarding, the experience was seamless. Responsive, creative, and dependable across every workstream.',
    outcome: '38% lower cost-per-hire across US & India',
  },
];

export const V5_OFFICES = [
  {
    id: 'usa',
    region: 'North America HQ',
    country: 'United States',
    city: 'Sterling, VA',
    address: 'Suite 101, 42618 Trade W Dr, Sterling, VA 20166',
    phone: '+1-703-814-0753',
    email: 'info@v5tech.ai',
    timezone: 'EST (UTC-5)',
    focus: 'Enterprise IT Consulting, Executive Staffing & US Payroll',
  },
  {
    id: 'india',
    region: 'APAC Engineering Hub',
    country: 'India',
    city: 'Hyderabad',
    address: 'Manjeera Corporate Trinity, Near JNTU, Hyderabad 500072',
    phone: '+91 94415 26100',
    email: 'info@v5tech.ai',
    timezone: 'IST (UTC+5:30)',
    focus: 'AI/ML Delivery Centers, Full-Stack Pods & RPO Operations',
  },
  {
    id: 'uk',
    region: 'EMEA Operations',
    country: 'United Kingdom',
    city: 'Wokingham',
    address: 'Unit-4, Elms Walk, Wokingham, RG40 2FE',
    phone: '+44 7459 930263',
    email: 'info@v5tech.ai',
    timezone: 'GMT (UTC+0)',
    focus: 'UK & European Contract Staffing and Digital Transformation',
  },
  {
    id: 'australia',
    region: 'ANZ Delivery',
    country: 'Australia',
    city: 'Thornton, NSW',
    address: 'Unit 1, 38 Thorncliffe Avenue, Thornton, NSW 2322',
    phone: '+61 0420927559',
    email: 'info@v5tech.ai',
    timezone: 'AEDT (UTC+11)',
    focus: 'Cloud Advisory, Regional RPO & Payroll Administration',
  },
];

export interface V5Insight {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
}

export const V5_INSIGHTS: V5Insight[] = [
  {
    id: 'rpo-faq',
    category: 'Recruiting Operations',
    date: 'Dec 26, 2025',
    readTime: '5 min read',
    title: 'Frequently Asked Questions about Recruiting Operations',
    summary: 'How modern RPO frameworks cut hiring bottlenecks while preserving technical bar quality.',
    body: [
      'Recruiting Operations (RPO) shifts technical hiring from reactive requisition chasing to a measurable engineering supply chain.',
      'By embedding dedicated sourcers, technical assessors, and talent-mapping analysts directly into your ATS, V5 Tech reduces manager screening hours by over 60% while keeping offer acceptance rates above 90%.',
      'Whether scaling a new AI platform pod in Hyderabad or hiring cleared cloud architects in Virginia, unified RPO telemetry gives leadership predictable weekly pipeline visibility.',
    ],
  },
  {
    id: 'latest-techniques',
    category: 'Talent Strategy',
    date: 'Dec 26, 2025',
    readTime: '4 min read',
    title: 'Latest Techniques and Processes in Technical Talent Mapping',
    summary: 'Structured skills matrices and asynchronous work-sample assessments replace slow screening loops.',
    body: [
      'Traditional keyword matching misses architectural fluency. Our technical talent mapping evaluates real system design experience, production cloud ownership, and domain fluency before a candidate reaches your engineering lead.',
      'Combined with structured interview scorecards, teams reach confident hiring decisions in two focused rounds rather than six.',
    ],
  },
  {
    id: 'ai-recruiters',
    category: 'AI & Automation',
    date: 'Dec 26, 2025',
    readTime: '6 min read',
    title: 'AI as a Force Multiplier for Enterprise Recruiters',
    summary: 'Pairing human judgment with automated pipeline intelligence to accelerate shortlist precision.',
    body: [
      'AI tooling excels at synthesizing unstructured skill graphs, benchmarking compensation bands across four continents, and automating interview scheduling logistics.',
      'At V5 Tech, human advisors own relationship trust, cultural calibration, and closing strategy—ensuring speed never compromises candidate experience.',
    ],
  },
  {
    id: 'recruiting-trends',
    category: 'Future of Work',
    date: 'Dec 26, 2025',
    readTime: '5 min read',
    title: 'Recruiting Trends: Where Technology and Talent Converge',
    summary: 'Why high-growth enterprises combine specialized IT consulting with elastic cross-border staffing.',
    body: [
      'The boundary between software consulting and strategic staffing has dissolved. Modern CTOs want partners who can architect the target cloud platform and staff the enduring team that runs it.',
      'Multi-hub delivery spanning the US, UK, India, and Australia allows organizations to maintain continuous engineering velocity with compliant local payroll.',
    ],
  },
];

export const V5_FAQS = [
  {
    q: 'How does V5 Tech combine IT consulting with staffing and RPO?',
    a: 'Unlike single-lane agencies, our senior architects can design your digital transformation or AI roadmap while our staffing and RPO teams simultaneously source, vet, and onboard the engineers needed to deliver and maintain it.',
  },
  {
    q: 'How quickly can V5 Tech deliver vetted engineering candidates?',
    a: 'For core cloud, data, AI/ML, and full-stack roles across the US, UK, India, and Australia, we typically present a technically vetted shortlist within 72 hours to 11 business days.',
  },
  {
    q: 'Do you support global payroll and contractor compliance?',
    a: 'Yes. Through our Payroll Services practice, we handle compliant onboarding, tax withholding, statutory benefits, and consolidated invoicing across all four operating regions.',
  },
  {
    q: 'What engagement models are available?',
    a: 'We offer fixed-scope IT & AI consulting sprints, permanent executive and technical placements, flexible contract-to-hire squads, and embedded RPO pods.',
  },
  {
    q: 'How are candidates vetted before reaching our hiring managers?',
    a: 'Every specialist completes structured technical screening, architecture/code review calibration, and communication verification aligned with your engineering rubric.',
  },
];

export const V5_COMPARISON_ROWS = [
  {
    dimension: 'Technical Vetting Depth',
    v5: 'Architect-led domain screening',
    inHouse: 'Varies by manager bandwidth',
    legacy: 'Keyword resume matching',
  },
  {
    dimension: 'IT + Talent Convergence',
    v5: 'Unified consulting & staffing',
    inHouse: 'Requires separate vendors',
    legacy: 'Recruiting only, no tech delivery',
  },
  {
    dimension: 'Global Payroll & Compliance',
    v5: 'Built-in across US, IN, UK, AU',
    inHouse: 'Heavy legal & EOR setup',
    legacy: 'Single-country limitation',
  },
  {
    dimension: 'Time to Shortlist',
    v5: '72 hours – 11 days',
    inHouse: '6–14 weeks average',
    legacy: '3–6 weeks unvetted',
  },
  {
    dimension: 'Elastic Scaling',
    v5: 'Scale up or down per sprint',
    inHouse: 'Fixed long-term overhead',
    legacy: 'Rigid placement lock-ins',
  },
];

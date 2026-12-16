import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../components/Layout.jsx';

const AI_OFFERINGS = [
  {
    id: 'ai-tab-1',
    num: '01',
    tab: 'Generative AI Solutions',
    eyebrow: '01 · Generative AI',
    title: 'Generative AI Solutions',
    lead: 'Empower your organization with advanced Generative AI solutions that improve productivity, enhance customer experiences, and streamline business processes.',
    items: [
      'Enterprise Generative AI applications',
      'AI-powered chatbots and virtual assistants',
      'Large Language Model (LLM) integration',
      'Retrieval-Augmented Generation (RAG) solutions',
      'AI-driven content and document generation',
      'Enterprise knowledge assistants',
      'Custom AI copilots'
    ]
  },
  {
    id: 'ai-tab-2',
    num: '02',
    tab: 'AI Agents & Automation',
    eyebrow: '02 · Agentic Workflows',
    title: 'AI Agents & Intelligent Automation',
    lead: 'Transform traditional business workflows into intelligent, automated operations with AI-driven agents and automation solutions.',
    items: [
      'Agentic AI solution development',
      'AI-powered workflow automation',
      'Intelligent document processing',
      'Business process automation',
      'Multi-agent AI systems',
      'AI-powered customer support',
      'AI integration with CRM, ERP, and enterprise applications'
    ]
  },
  {
    id: 'ai-tab-3',
    num: '03',
    tab: 'Machine Learning & Analytics',
    eyebrow: '03 · Data Intelligence',
    title: 'Machine Learning & Predictive Analytics',
    lead: 'Make informed business decisions using machine learning, data intelligence, and predictive analytics.',
    items: [
      'Custom machine learning model development',
      'Predictive business analytics',
      'Customer behavior analysis',
      'Sales and demand forecasting',
      'Fraud and anomaly detection',
      'Recommendation engines',
      'AI-powered business intelligence'
    ]
  },
  {
    id: 'ai-tab-4',
    num: '04',
    tab: 'AI Application Development',
    eyebrow: '04 · Engineering',
    title: 'AI Application Development',
    lead: 'Build scalable, secure, and intelligent applications designed to address real-world business challenges.',
    items: [
      'Custom AI software development',
      'AI-enabled web and mobile applications',
      'AI API development and integration',
      'Natural Language Processing (NLP)',
      'Computer vision applications',
      'AI-powered search and recommendation systems',
      'AI application modernization'
    ]
  },
  {
    id: 'ai-tab-5',
    num: '05',
    tab: 'Enterprise AI Integration',
    eyebrow: '05 · Enterprise Scale',
    title: 'Enterprise AI Integration',
    lead: 'Integrate AI capabilities into your existing enterprise ecosystem to improve productivity without disrupting core operations.',
    items: [
      'AI integration with existing enterprise platforms',
      'Cloud-based AI solutions',
      'AI-powered data processing',
      'Legacy application AI enablement',
      'Intelligent enterprise workflows',
      'Scalable AI deployment',
      'AI performance monitoring'
    ]
  },
  {
    id: 'ai-tab-6',
    num: '06',
    tab: 'AI Consulting & Strategy',
    eyebrow: '06 · Roadmap & Governance',
    title: 'AI Consulting & Strategy',
    lead: 'Build a practical AI adoption roadmap aligned with your business objectives.',
    items: [
      'AI readiness assessments',
      'AI use-case identification',
      'AI adoption strategy',
      'Proof-of-concept development',
      'AI architecture consulting',
      'Responsible AI and governance advisory',
      'AI implementation roadmaps'
    ]
  }
];

const BUSINESS_SOLUTIONS = [
  ['High customer support workload', 'AI customer service agents'],
  ['Manual document processing', 'Intelligent document automation'],
  ['Difficulty finding business information', 'Enterprise AI knowledge assistants'],
  ['Inefficient internal workflows', 'Agentic AI automation'],
  ['Limited predictive insights', 'AI-powered predictive analytics'],
  ['Complex enterprise data', 'AI-powered analytics and reporting']
];

const INDUSTRIES = [
  'Information Technology',
  'Banking and Financial Services',
  'Healthcare and Life Sciences',
  'Retail and E-commerce',
  'Manufacturing',
  'Telecommunications',
  'Education and EdTech',
  'Logistics and Supply Chain'
];

export default function AiServicesPage() {
  const [activeTab, setActiveTab] = useState(AI_OFFERINGS[0].id);

  return (
    <>
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb-a"></span>
          <span className="hero-orb hero-orb-b"></span>
        </div>
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/#services">Services</Link>
            <span className="breadcrumb-sep">/</span>
            <span>AI Services</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>AI Services &middot; Innovate Smarter. Automate Faster. Grow with AI.</p>
          <h1 className="page-hero-title">Transforming businesses through <span className="text-accent">intelligent AI solutions</span></h1>
          <p className="page-hero-lead">
            At V5 Tech, we help organizations harness the power of Artificial Intelligence, Generative AI, and intelligent automation to accelerate digital transformation, optimize operations, and unlock new growth opportunities.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn-primary" href="#offerings">
              Explore AI Solutions
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <Link className="btn btn-outline" to="/?service=AI+Services#contact">Talk to Our AI Experts</Link>
          </div>
        </div>
      </section>

      <section className="section" id="offerings">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Our AI Service Offerings</p>
            <h2 className="section-title">End-to-end AI built for <span className="text-accent">enterprise impact</span></h2>
            <p className="section-lead">Our AI services focus on designing, developing, integrating, and scaling intelligent solutions tailored to your business requirements.</p>
          </div>

          <div className="cap-layout">
            <div className="cap-tabs" role="tablist" aria-label="AI Service Offerings">
              {AI_OFFERINGS.map((item) => (
                <button
                  key={item.id}
                  className={`cap-tab-btn${activeTab === item.id ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === item.id}
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className="cap-tab-num">{item.num}</span>
                  <span>{item.tab}</span>
                </button>
              ))}
            </div>

            <div>
              {AI_OFFERINGS.map((item) => (
                <article
                  key={item.id}
                  className={`cap-panel${activeTab === item.id ? ' is-active' : ''}`}
                  role="tabpanel"
                >
                  <p className="cap-panel-eyebrow">{item.eyebrow}</p>
                  <h3>{item.title}</h3>
                  <p className="cap-panel-lead">{item.lead}</p>
                  <p className="cap-panel-sub">Our capabilities include</p>
                  <ul className="cap-list">
                    {item.items.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-about">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>AI Solutions for Business</p>
            <h2 className="section-title">How our AI solves <span className="text-accent">real business challenges</span></h2>
            <p className="section-lead">From reducing support queues to automating document workflows, we match practical AI architectures to measurable outcomes.</p>
          </div>

          <div className="solution-table-wrap">
            <table className="solution-table">
              <thead>
                <tr>
                  <th>Business Challenge</th>
                  <th>V5 Tech Solution</th>
                </tr>
              </thead>
              <tbody>
                {BUSINESS_SOLUTIONS.map(([challenge, solution]) => (
                  <tr key={challenge}>
                    <td>{challenge}</td>
                    <td>{solution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '28px' }}>
            <Link className="btn btn-primary" to="/?service=AI+Services#contact">
              Discuss Your AI Requirements With Our Experts
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true"></span>Industries We Support<span className="eyebrow-line" aria-hidden="true"></span></p>
            <h2 className="section-title">Tailored AI solutions for <span className="text-accent">your sector</span></h2>
          </div>

          <div className="industry-tags">
            {INDUSTRIES.map((ind) => (
              <div className="industry-tag-card" key={ind}>
                <span className="industry-tag-dot" aria-hidden="true"></span>
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2 className="cta-banner-title">Build the Future of Your Business with AI</h2>
            <p className="cta-banner-text">Transform your business with intelligent AI solutions designed to accelerate innovation, enhance productivity, and create competitive advantages.</p>
          </div>
          <div className="cta-banner-actions">
            <Link className="btn btn-primary btn-primary-light" to="/?service=AI+Services#contact">Request an AI Consultation</Link>
            <a className="btn btn-outline-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Talk to Our AI Experts</a>
          </div>
        </div>
      </section>
    </>
  );
}

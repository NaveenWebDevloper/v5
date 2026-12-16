import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from '../components/Layout.jsx';

const CYBER_OFFERINGS = [
  {
    id: 'cyb-tab-1',
    num: '01',
    tab: 'Consulting & Risk Assessment',
    eyebrow: '01 · Strategy & Risk',
    title: 'Cybersecurity Consulting & Risk Assessment',
    lead: 'Identify security gaps, assess vulnerabilities, and develop effective strategies to protect critical business assets.',
    items: [
      'Cybersecurity risk assessments',
      'Security posture assessments',
      'IT infrastructure security reviews',
      'Vulnerability assessments',
      'Security architecture consulting',
      'Cybersecurity strategy and roadmaps',
      'Third-party security risk assessments'
    ]
  },
  {
    id: 'cyb-tab-2',
    num: '02',
    tab: 'VAPT & Penetration Testing',
    eyebrow: '02 · Offensive Testing',
    title: 'Vulnerability Assessment & Penetration Testing (VAPT)',
    lead: 'Identify and address security weaknesses through structured assessments and authorized penetration testing.',
    items: [
      'Network vulnerability assessments',
      'Web application penetration testing',
      'API security testing',
      'Mobile application security assessments',
      'Infrastructure penetration testing',
      'Security configuration reviews',
      'Vulnerability remediation guidance'
    ]
  },
  {
    id: 'cyb-tab-3',
    num: '03',
    tab: 'Security Ops & Monitoring',
    eyebrow: '03 · Threat Detection',
    title: 'Security Operations & Threat Monitoring',
    lead: "Strengthen your organization's ability to identify, investigate, and respond to potential security threats.",
    items: [
      'Security Operations Center (SOC) advisory and enablement',
      'Security Information and Event Management (SIEM)',
      'Security monitoring and alert management',
      'Threat detection and analysis',
      'Security incident investigation',
      'Threat intelligence integration',
      'Incident response planning'
    ]
  },
  {
    id: 'cyb-tab-4',
    num: '04',
    tab: 'Cloud Security Services',
    eyebrow: '04 · Multi-Cloud Defense',
    title: 'Cloud Security Services',
    lead: 'Protect cloud environments, applications, and sensitive business data through comprehensive cloud security practices.',
    items: [
      'AWS, Microsoft Azure, and Google Cloud security assessments',
      'Cloud security architecture',
      'Cloud configuration reviews',
      'Cloud workload protection',
      'Identity and access management',
      'Cloud compliance assessments',
      'Multi-cloud security consulting'
    ]
  },
  {
    id: 'cyb-tab-5',
    num: '05',
    tab: 'Identity & Access (IAM)',
    eyebrow: '05 · Zero Trust',
    title: 'Identity & Access Management (IAM)',
    lead: 'Establish secure identity management practices that help ensure the right individuals have appropriate access to business systems.',
    items: [
      'Identity and Access Management solutions',
      'Privileged Access Management (PAM)',
      'Multi-Factor Authentication (MFA)',
      'Single Sign-On (SSO)',
      'Role-Based Access Control (RBAC)',
      'Identity governance',
      'Zero Trust security architecture'
    ]
  },
  {
    id: 'cyb-tab-6',
    num: '06',
    tab: 'App Security & DevSecOps',
    eyebrow: '06 · Secure SDLC',
    title: 'Application Security & DevSecOps',
    lead: 'Integrate security into the software development lifecycle to identify risks earlier and support secure application delivery.',
    items: [
      'Secure software development practices',
      'DevSecOps implementation',
      'Static Application Security Testing (SAST)',
      'Dynamic Application Security Testing (DAST)',
      'API security assessments',
      'Secure code reviews',
      'CI/CD pipeline security'
    ]
  },
  {
    id: 'cyb-tab-7',
    num: '07',
    tab: 'Governance, Risk & Compliance',
    eyebrow: '07 · Compliance Advisory',
    title: 'Governance, Risk & Compliance (GRC)',
    lead: "Support your organization's cybersecurity governance through structured risk management, security policies, and compliance readiness.",
    items: [
      'ISO/IEC 27001 readiness support',
      'NIST Cybersecurity Framework alignment',
      'SOC 2 readiness advisory',
      'GDPR-related security assessments',
      'PCI DSS compliance readiness',
      'Security policy development',
      'Risk and compliance gap assessments',
      'Security audit preparation'
    ]
  },
  {
    id: 'cyb-tab-8',
    num: '08',
    tab: 'Incident Response & Resilience',
    eyebrow: '08 · Business Continuity',
    title: 'Incident Response & Cyber Resilience',
    lead: 'Prepare your organization to respond to cybersecurity incidents and recover critical operations effectively.',
    items: [
      'Incident response planning',
      'Cyber incident readiness assessments',
      'Business continuity planning',
      'Disaster recovery strategy',
      'Ransomware preparedness assessments',
      'Backup and recovery security reviews',
      'Security awareness and response training'
    ]
  }
];

const DELIVERABLES = [
  ['01', 'Security Assessment Report', 'Executive and technical summary of your tested infrastructure, cloud, and application security posture.'],
  ['02', 'Identified Vulnerabilities & Risk Ratings', 'Prioritized findings categorized by severity, exploitability, and potential business impact.'],
  ['03', 'Remediation Recommendations', 'Step-by-step technical guidance to close security gaps across code, cloud, and network configurations.'],
  ['04', 'Security Improvement Roadmap', 'Phased short-term and long-term milestones aligned with your compliance and operational priorities.'],
  ['05', 'Follow-Up Consultation', 'Dedicated walkthrough with our cybersecurity consultants to review findings and support remediation planning.']
];

const INDUSTRIES = [
  'Banking and Financial Services',
  'Healthcare and Life Sciences',
  'Information Technology',
  'Retail and E-commerce',
  'Manufacturing',
  'Telecommunications',
  'Education',
  'Professional Services'
];

export default function CybersecurityPage() {
  const [activeTab, setActiveTab] = useState(CYBER_OFFERINGS[0].id);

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
            <span>Cybersecurity Services</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Cybersecurity Services &middot; Secure Today. Resilient Tomorrow.</p>
          <h1 className="page-hero-title">Protecting digital enterprises. <span className="text-accent">Securing business continuity.</span></h1>
          <p className="page-hero-lead">
            At V5 Tech, we help organizations strengthen their security posture through proactive cybersecurity strategies, risk assessments, security engineering, and ongoing protection services.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn-primary" href="#offerings">
              Explore Cybersecurity Services
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <Link className="btn btn-outline" to="/?service=Cybersecurity+Services#contact">Request a Security Assessment</Link>
          </div>
        </div>
      </section>

      <section className="section" id="offerings">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Our Cybersecurity Service Offerings</p>
            <h2 className="section-title">Comprehensive defense across <span className="text-accent">cloud, apps &amp; identity</span></h2>
            <p className="section-lead">From cloud security and application protection to threat monitoring and compliance advisory, we help businesses navigate evolving cybersecurity challenges with confidence.</p>
          </div>

          <div className="cap-layout">
            <div className="cap-tabs" role="tablist" aria-label="Cybersecurity Service Offerings">
              {CYBER_OFFERINGS.map((item) => (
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
              {CYBER_OFFERINGS.map((item) => (
                <article
                  key={item.id}
                  className={`cap-panel cap-panel-cyber${activeTab === item.id ? ' is-active' : ''}`}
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
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>What You Receive</p>
            <h2 className="section-title">Cybersecurity Assessment <span className="text-accent">Deliverables</span></h2>
            <p className="section-lead">Every security assessment concludes with clear, actionable documentation and remediation guidance for your engineering and leadership teams.</p>
          </div>

          <div className="detail-grid-3">
            {DELIVERABLES.map(([num, title, desc]) => (
              <article className="detail-card" key={num}>
                <span className="detail-card-num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '28px' }}>
            <Link className="btn btn-primary" to="/?service=Cybersecurity+Services#contact">
              Request a Security Assessment
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true"></span>Industries We Support<span className="eyebrow-line" aria-hidden="true"></span></p>
            <h2 className="section-title">Securing critical operations <span className="text-accent">across sectors</span></h2>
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
            <h2 className="cta-banner-title">Strengthen Your Cybersecurity. Protect Your Business.</h2>
            <p className="cta-banner-text">Build a stronger security foundation with cybersecurity services designed to reduce risk, safeguard critical assets, and support business continuity.</p>
          </div>
          <div className="cta-banner-actions">
            <Link className="btn btn-primary btn-primary-light" to="/?service=Cybersecurity+Services#contact">Request a Security Assessment</Link>
            <a className="btn btn-outline-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Speak with a Cybersecurity Consultant</a>
          </div>
        </div>
      </section>
    </>
  );
}

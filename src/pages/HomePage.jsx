import React from 'react';
import { Link } from 'react-router-dom';
import EnquiryForm from '../components/EnquiryForm.jsx';
import { LINKEDIN_URL, WHATSAPP_URL } from '../components/Layout.jsx';

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb-a"></span>
          <span className="hero-orb hero-orb-b"></span>
          <span className="hero-grid"></span>
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden="true"></span>
              AI Services &middot; Cybersecurity &middot; IT Consulting &amp; Staffing
            </p>
            <h1 className="hero-title">
              AI-Powered Innovation.<br />
              Enterprise Security.<br />
              <span className="text-accent">Global Technology Talent.</span>
            </h1>
            <p className="hero-lead">
              V5 Tech Innovations empowers businesses through Artificial Intelligence, Cybersecurity, IT Consulting, and specialized technology staffing solutions. We help organizations innovate faster, strengthen security, and build high-performing teams.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#services">
                Explore Our Services
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a className="btn btn-outline" href="#contact">Talk to Our Experts</a>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-number">2<span className="trust-plus"> offices</span></span>
                <span className="trust-label">Sterling, VA &amp; Hyderabad</span>
              </div>
              <div className="trust-divider" aria-hidden="true"></div>
              <div className="trust-item">
                <span className="trust-number">4<span className="trust-plus"> pillars</span></span>
                <span className="trust-label">AI, Security, IT &amp; Staffing</span>
              </div>
              <div className="trust-divider" aria-hidden="true"></div>
              <div className="trust-item">
                <span className="trust-number">24<span className="trust-plus">/7</span></span>
                <span className="trust-label">Cross-timezone delivery</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-card">
              <div className="panel-card-header">
                <span className="panel-badge">What we do</span>
              </div>
              <ul className="panel-list">
                <li className="panel-list-item">
                  <span className="panel-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" /></svg>
                  </span>
                  <div>
                    <strong>AI &amp; Generative AI</strong>
                    <p>LLMs, RAG, AI agents, machine learning &amp; workflow automation.</p>
                  </div>
                </li>
                <li className="panel-list-item">
                  <span className="panel-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <div>
                    <strong>Cybersecurity Services</strong>
                    <p>VAPT, cloud security, SOC/SIEM, IAM, DevSecOps &amp; GRC.</p>
                  </div>
                </li>
                <li className="panel-list-item">
                  <span className="panel-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M17 20v-1a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M23 20v-1a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                  </span>
                  <div>
                    <strong>Staffing, RPO &amp; Consulting</strong>
                    <p>Permanent, contract &amp; executive hiring plus payroll &amp; IT delivery.</p>
                  </div>
                </li>
              </ul>
              <a className="panel-cta" href="#contact">
                <span>Talk to our team</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>
        </div>
        <a className="scroll-hint" href="#services" aria-label="Scroll to services">
          <span className="scroll-hint-mouse" aria-hidden="true"><span className="scroll-hint-wheel"></span></span>
          <span>Scroll</span>
        </a>
      </section>

      {/* Services */}
      <section className="section section-services" id="services">
        <div className="container">
          <div className="section-heading section-heading-row ai-spotlight-header">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Intelligent Innovation. Trusted Security.</p>
              <h2 className="section-title">Solutions built around <span className="text-accent">your goals</span></h2>
            </div>
            <p className="section-lead">From Generative AI and autonomous agents to enterprise cybersecurity, IT consulting, and global talent delivery.</p>
          </div>

          <div className="ai-spotlight-grid">
            <article className="ai-spotlight-card">
              <span className="ai-spotlight-badge">AI Services</span>
              <h3>Accelerate Digital Transformation with Artificial Intelligence</h3>
              <p>Unlock new business opportunities with Generative AI, intelligent automation, machine learning, AI agents, predictive analytics, and enterprise AI integration.</p>
              <p>We help organizations develop and adopt AI-powered solutions that improve efficiency, enhance customer experiences, and support data-driven decision-making.</p>
              <div className="ai-pill-list">
                <span className="ai-pill">Generative AI</span>
                <span className="ai-pill">Agentic AI</span>
                <span className="ai-pill">Machine Learning</span>
                <span className="ai-pill">AI Automation</span>
                <span className="ai-pill">AI Consulting</span>
                <span className="ai-pill">Enterprise AI Solutions</span>
              </div>
              <Link className="btn btn-primary ai-spotlight-cta" to="/ai-services">
                Explore AI Services
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </article>

            <article className="ai-spotlight-card ai-spotlight-card-cyber">
              <span className="ai-spotlight-badge">Cybersecurity Services</span>
              <h3>Protect Your Digital Assets. Strengthen Your Cyber Resilience.</h3>
              <p>Safeguard your business with cybersecurity consulting, vulnerability assessments, penetration testing, cloud security, identity management, threat monitoring, and compliance advisory.</p>
              <p>We help enterprises identify cyber risks, strengthen security controls, and protect critical business operations.</p>
              <div className="ai-pill-list">
                <span className="ai-pill">Cybersecurity Consulting</span>
                <span className="ai-pill">VAPT</span>
                <span className="ai-pill">Cloud Security</span>
                <span className="ai-pill">SOC &amp; SIEM</span>
                <span className="ai-pill">IAM</span>
                <span className="ai-pill">DevSecOps</span>
                <span className="ai-pill">GRC</span>
              </div>
              <Link className="btn btn-primary ai-spotlight-cta" to="/cybersecurity">
                Explore Cybersecurity Services
                <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </article>
          </div>

          <div className="services-grid">
            <article className="service-card">
              <div className="service-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 21h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </div>
              <h3 className="service-title">IT Consulting</h3>
              <p className="service-text">Transform your business with strategic IT consulting that helps you navigate the digital landscape and optimize technology investments.</p>
              <ul className="service-points">
                <li>Strategy &amp; Planning</li>
                <li>Digital Transformation</li>
                <li>Cloud Solutions</li>
                <li>Cybersecurity</li>
              </ul>
              <Link className="service-card-link" to="/it-consulting">
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </article>

            <article className="service-card">
              <div className="service-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </div>
              <h3 className="service-title">Staffing Solutions</h3>
              <p className="service-text">Find the right talent with tailored staffing services designed to secure the best people for your organization.</p>
              <ul className="service-points">
                <li>Permanent Staffing</li>
                <li>Contract Staffing</li>
                <li>Temporary Staffing</li>
                <li>Executive Search</li>
              </ul>
              <Link className="service-card-link" to="/staffing">
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </article>

            <article className="service-card">
              <div className="service-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M20 8v6m-3-3h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </div>
              <h3 className="service-title">RPO Services</h3>
              <p className="service-text">Streamline your recruitment with Recruitment Process Outsourcing. We manage hiring so you can focus on your core business.</p>
              <ul className="service-points">
                <li>End-to-End Recruitment</li>
                <li>Talent Mapping</li>
                <li>Onboarding Solutions</li>
              </ul>
              <Link className="service-card-link" to="/rpo">
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </article>

            <article className="service-card">
              <div className="service-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3 className="service-title">Payroll Services</h3>
              <p className="service-text">Simplify payroll management with accurate, compliant, and efficient payroll services that remove the administrative burden.</p>
              <ul className="service-points">
                <li>Payroll Processing</li>
                <li>Tax Compliance</li>
                <li>Benefits Administration</li>
                <li>Time &amp; Attendance Tracking</li>
              </ul>
              <Link className="service-card-link" to="/payroll">
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </article>
          </div>

          {/* IT Staffing Prominence */}
          <div className="staffing-spotlight">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Global Technology Staffing</p>
              <h3>Connecting Global Businesses With Exceptional Technology Talent.</h3>
              <p>Scale engineering and IT delivery across the USA and India with vetted specialists in permanent, contract, RPO, and dedicated offshore team models.</p>
              <div className="staffing-specs">
                <span className="staffing-spec-pill">Software Development</span>
                <span className="staffing-spec-pill">Cloud Engineering</span>
                <span className="staffing-spec-pill">Data Engineering</span>
                <span className="staffing-spec-pill">Artificial Intelligence</span>
                <span className="staffing-spec-pill">Cybersecurity</span>
                <span className="staffing-spec-pill">Dedicated Offshore Teams</span>
              </div>
            </div>
            <Link className="btn btn-primary" to="/?service=Staffing+Solutions#contact">
              Submit Your Staffing Requirements
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="section section-about" id="about">
        <div className="container about-layout">
          <div className="about-media">
            <div className="about-photo-wrap">
              <img className="about-photo" src="https://www.v5tech.ai/wp-content/uploads/2024/10/about-Is.jpg" alt="V5 Tech Innovations team collaborating" loading="lazy" width="1000" height="1200" />
              <div className="about-float-card">
                <div className="about-float-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><path d="m9 11 3 3L22 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div>
                  <strong>Trusted partner</strong>
                  <p>For AI, security &amp; IT delivery</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>About V5 Tech</p>
            <h2 className="section-title">A partner you can <span className="text-accent">depend on</span></h2>
            <p className="section-lead section-lead-left">
              V5 Tech Innovations is a leading AI, cybersecurity, staffing, and IT consulting firm dedicated to delivering customized solutions that drive success.
            </p>
            <div className="why-list">
              <div className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="m8 12 3 3 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <h3>Integrity</h3>
                  <p>We uphold the highest standards of honesty and transparency in everything we do.</p>
                </div>
              </div>
              <div className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <h3>Innovation</h3>
                  <p>We embrace creativity to deliver cutting-edge AI and technology solutions for evolving business needs.</p>
                </div>
              </div>
              <div className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </span>
                <div>
                  <h3>Collaboration</h3>
                  <p>We work closely with our clients to achieve mutual success and lasting partnerships.</p>
                </div>
              </div>
            </div>
            <p className="about-mission">
              <strong>Mission &amp; Vision.</strong> To provide innovative, efficient, and reliable solutions that empower clients to achieve their business objectives — a future where technology and talent converge to create limitless possibilities.
            </p>
            <Link className="text-link" to="/about">
              Explore our story &amp; global offices
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-industries" id="why-us">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true"></span>Why Choose Us<span className="eyebrow-line" aria-hidden="true"></span></p>
            <h2 className="section-title">Explore why clients choose <span className="text-accent">V5 Tech</span></h2>
            <p className="section-lead">Seasoned professionals, customized solutions, and offices across the USA and India.</p>
          </div>
          <div className="industries-grid">
            <div className="industry-card">
              <span className="industry-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h3>Experience &amp; Expertise</h3>
              <p>Seasoned professionals who understand your industry and deliver the right solution.</p>
            </div>
            <div className="industry-card">
              <span className="industry-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
              </span>
              <h3>Client-First Delivery</h3>
              <p>Responsive communication, transparent milestones, and dedicated account support on every engagement.</p>
            </div>
            <div className="industry-card">
              <span className="industry-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="m9 12 2 2 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <h3>Trust &amp; Reliability</h3>
              <p>Honest, transparent partnerships with solutions you can count on every time.</p>
            </div>
            <div className="industry-card">
              <span className="industry-icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" strokeWidth="1.6" /></svg>
              </span>
              <h3>USA &amp; India Presence</h3>
              <p>Offices in Sterling, Virginia and Hyderabad, India to support clients across regions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2 className="cta-banner-title">Ready to build your next team or AI initiative?</h2>
            <p className="cta-banner-text">Let's talk about how V5 Tech can support your AI, cybersecurity, staffing, and IT goals.</p>
          </div>
          <div className="cta-banner-actions">
            <a className="btn btn-primary btn-primary-light" href="#contact">Get in Touch</a>
            <a className="btn btn-outline-light" id="cta-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact / Enquiry Form */}
      <section className="section section-contact" id="contact">
        <div className="container contact-layout">
          <div className="contact-intro">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Contact Us</p>
            <h2 className="section-title">Let's start the <span className="text-accent">conversation</span></h2>
            <p className="section-lead section-lead-left">
              Tell us about your AI, cybersecurity, staffing, recruitment, or IT needs. Our team will get back to you within one business day.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.11 4.14 2 2 0 0 1 3.09 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
                <div>
                  <span className="contact-detail-label">Call us</span>
                  <a className="contact-detail-value" href="tel:+17038140753">+1-703-814-0753</a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="m22 6-10 7L2 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
                <div>
                  <span className="contact-detail-label">Email us</span>
                  <a className="contact-detail-value" href="mailto:info@v5tech.ai">info@v5tech.ai</a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
                <div>
                  <span className="contact-detail-label">USA office</span>
                  <span className="contact-detail-value">Suite 101, 42618 Trade W Dr, Sterling, VA 20166</span>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
                <div>
                  <span className="contact-detail-label">India office</span>
                  <span className="contact-detail-value">Manjeera Corporate Trinity Near JNTU Hyderabad 500072 &middot; +91 94415 26100</span>
                </div>
              </div>
            </div>

            <div className="contact-whatsapp-note">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#25a86a" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M20.52 3.449A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
              <p>Prefer a quick chat? <a className="inline-wa-link" id="inline-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>.</p>
            </div>

            <div style={{ marginTop: '20px' }}>
              <a className="btn btn-linkedin" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                Follow V5 Tech on LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-form-wrap">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}

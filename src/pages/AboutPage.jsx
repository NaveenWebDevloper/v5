import React from 'react';
import { Link } from 'react-router-dom';
import { LINKEDIN_URL, WHATSAPP_URL } from '../components/Layout.jsx';

export default function AboutPage() {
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
            <span>About Us &amp; Global Presence</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>About V5 Tech Innovations</p>
          <h1 className="page-hero-title">Where talent and technology <span className="text-accent">converge</span></h1>
          <p className="page-hero-lead">
            V5 Tech Innovations is a leading AI, cybersecurity, staffing, and IT consulting firm dedicated to delivering customized solutions that drive measurable business success across the USA and India.
          </p>
          <div className="page-hero-actions">
            <Link className="btn btn-primary" to="/#contact">
              Work With Us
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <a className="btn btn-outline" href="#global-presence">Our Global Offices</a>
            <a className="btn btn-linkedin" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Follow V5 Tech on LinkedIn</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-layout">
          <div className="about-media">
            <div className="about-photo-wrap">
              <img className="about-photo" src="https://www.v5tech.ai/wp-content/uploads/2024/10/about-Is.jpg" alt="V5 Tech Innovations team collaborating" loading="lazy" width="1000" height="1200" />
              <div className="about-float-card">
                <div className="about-float-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><path d="m9 11 3 3L22 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div>
                  <strong>USA &amp; India</strong>
                  <p>Sterling, VA &amp; Hyderabad</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Who We Are</p>
            <h2 className="section-title">A partner you can <span className="text-accent">depend on</span></h2>
            <p className="section-lead section-lead-left">
              Our team comprises seasoned professionals committed to understanding and addressing the unique challenges faced by businesses across diverse industries.
            </p>
            <div className="why-list">
              <div className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="m8 12 3 3 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <h3>Integrity</h3>
                  <p>We uphold the highest standards of honesty and transparency in every placement, engagement, and client relationship.</p>
                </div>
              </div>
              <div className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <div>
                  <h3>Innovation</h3>
                  <p>We embrace modern recruiting methods and emerging AI technology to solve evolving business and workforce needs.</p>
                </div>
              </div>
              <div className="why-item">
                <span className="why-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.6" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </span>
                <div>
                  <h3>Collaboration</h3>
                  <p>We work closely alongside your leadership and HR teams to achieve mutual success and lasting partnerships.</p>
                </div>
              </div>
            </div>
            <p className="about-mission">
              <strong>Mission &amp; Vision.</strong> To provide innovative, efficient, and reliable solutions that empower clients to achieve their business objectives — a future where technology and talent converge to create limitless possibilities.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-about" id="global-presence">
        <div className="container">
          <div className="section-heading section-heading-center">
            <p className="eyebrow eyebrow-center"><span className="eyebrow-line" aria-hidden="true"></span>Global Presence<span className="eyebrow-line" aria-hidden="true"></span></p>
            <h2 className="section-title">Serving clients across <span className="text-accent">USA &amp; India</span></h2>
            <p className="section-lead">Our dual-continent operations combine local market expertise with round-the-clock sourcing and delivery.</p>
          </div>

          <div className="office-grid">
            <article className="office-card">
              <span className="office-tag">United States HQ</span>
              <h3>Sterling, Virginia</h3>
              <p>Our U.S. headquarters leads client strategy, enterprise account management, AI &amp; IT consulting delivery, and nationwide staffing across North America.</p>
              <div className="office-meta">
                <span><strong>Address:</strong> Suite 101, 42618 Trade W Dr, Sterling, VA 20166</span>
                <span><strong>Phone:</strong> <a href="tel:+17038140753">+1-703-814-0753</a></span>
                <span><strong>Email:</strong> <a href="mailto:info@v5tech.ai">info@v5tech.ai</a></span>
              </div>
            </article>

            <article className="office-card office-card-secondary">
              <span className="office-tag">India Delivery Center</span>
              <h3>Hyderabad, Telangana</h3>
              <p>Our India operations power 24/7 talent sourcing, RPO delivery, technical screening, and cross-border AI &amp; IT engineering support.</p>
              <div className="office-meta">
                <span><strong>Address:</strong> Manjeera Corporate Trinity, Near JNTU, Hyderabad 500072</span>
                <span><strong>Phone:</strong> <a href="tel:+919441526100">+91 94415 26100</a></span>
                <span><strong>Email:</strong> <a href="mailto:info@v5tech.ai">info@v5tech.ai</a></span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2 className="cta-banner-title">Ready to partner with V5 Tech Innovations?</h2>
            <p className="cta-banner-text">Connect with our US or India team to discuss AI, cybersecurity, staffing, RPO, payroll, or IT consulting.</p>
          </div>
          <div className="cta-banner-actions">
            <Link className="btn btn-primary btn-primary-light" to="/#contact">Get in Touch</Link>
            <a className="btn btn-outline-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

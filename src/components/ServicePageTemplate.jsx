import React from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_URL } from './Layout.jsx';

export default function ServicePageTemplate({
  breadcrumb,
  eyebrow,
  titlePrefix,
  titleAccent,
  lead,
  primaryCtaLabel,
  primaryCtaService,
  secondaryCtaLabel,
  secondaryCtaTo,
  sectionEyebrow,
  sectionTitlePrefix,
  sectionTitleAccent,
  sectionLead,
  cards,
  gridCols = 2,
  processEyebrow,
  processTitlePrefix,
  processTitleAccent,
  processLead,
  processSteps,
  bannerTitle,
  bannerText
}) {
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
            <span>{breadcrumb}</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>{eyebrow}</p>
          <h1 className="page-hero-title">{titlePrefix} <span className="text-accent">{titleAccent}</span></h1>
          <p className="page-hero-lead">{lead}</p>
          <div className="page-hero-actions">
            <Link className="btn btn-primary" to={`/?service=${encodeURIComponent(primaryCtaService)}#contact`}>
              {primaryCtaLabel}
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            {secondaryCtaLabel && secondaryCtaTo && (
              <Link className="btn btn-outline" to={secondaryCtaTo}>{secondaryCtaLabel}</Link>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>{sectionEyebrow}</p>
            <h2 className="section-title">{sectionTitlePrefix} <span className="text-accent">{sectionTitleAccent}</span></h2>
            <p className="section-lead">{sectionLead}</p>
          </div>

          <div className={gridCols === 3 ? 'detail-grid-3' : 'detail-grid-2'}>
            {cards.map(([num, title, desc]) => (
              <article className="detail-card" key={num}>
                <span className="detail-card-num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {processSteps && (
        <section className="section section-about">
          <div className="container">
            <div className="section-heading section-heading-center">
              <p className="eyebrow eyebrow-center">
                <span className="eyebrow-line" aria-hidden="true"></span>
                {processEyebrow}
                <span className="eyebrow-line" aria-hidden="true"></span>
              </p>
              <h2 className="section-title">{processTitlePrefix} <span className="text-accent">{processTitleAccent}</span></h2>
              <p className="section-lead">{processLead}</p>
            </div>

            <div className={processSteps.length === 2 ? 'detail-grid-2' : 'detail-grid-3'}>
              {processSteps.map(([num, title, desc]) => (
                <div className="detail-card" key={title}>
                  {num && <span className="detail-card-num">{num}</span>}
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2 className="cta-banner-title">{bannerTitle}</h2>
            <p className="cta-banner-text">{bannerText}</p>
          </div>
          <div className="cta-banner-actions">
            <Link className="btn btn-primary btn-primary-light" to={`/?service=${encodeURIComponent(primaryCtaService)}#contact`}>Get in Touch</Link>
            <a className="btn btn-outline-light" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

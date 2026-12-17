import React from 'react';
import { Link, useParams } from 'react-router-dom';
import ServicePageTemplate from '../components/ServicePageTemplate.jsx';
import { useServices } from '../context/ServicesContext.jsx';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { services, loading, getBySlug } = useServices();
  const service = getBySlug(slug);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <p className="admin-muted">Loading service...</p>
        </div>
      </section>
    );
  }

  if (!service || service.isActive === false) {
    return (
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb-a"></span>
          <span className="hero-orb hero-orb-b"></span>
        </div>
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Service not found</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Service not found</p>
          <h1 className="page-hero-title">We couldn&rsquo;t find that <span className="text-accent">service</span></h1>
          <p className="page-hero-lead">
            The service may have been renamed or is no longer available. Browse our current services from the homepage.
          </p>
          <div className="page-hero-actions">
            <Link className="btn btn-primary" to="/#services">View All Services</Link>
            <Link className="btn btn-outline" to="/">Back to Home</Link>
          </div>
        </div>
      </section>
    );
  }

  const features = Array.isArray(service.features) ? service.features : [];
  const cards = features.map((feature, index) => [
    String(index + 1).padStart(2, '0'),
    feature.title || '',
    feature.description || ''
  ]);

  return (
    <ServicePageTemplate
      breadcrumb={service.name}
      eyebrow={service.name}
      titlePrefix={service.heroTitlePrefix || 'Discover'}
      titleAccent={service.heroAccent || service.name}
      lead={service.heroLead || service.shortDescription}
      primaryCtaLabel="Talk to Our Experts"
      primaryCtaService={service.name}
      sectionEyebrow="Capabilities"
      sectionTitlePrefix="What this"
      sectionTitleAccent="service covers"
      sectionLead={
        service.shortDescription ||
        'Explore how our team can support your business goals with tailored delivery and measurable outcomes.'
      }
      cards={cards}
      gridCols={cards.length === 3 ? 3 : 2}
      bannerTitle={`Ready to get started with ${service.name}?`}
      bannerText={
        service.shortDescription ||
        'Talk to our team about your requirements and how we can help.'
      }
    />
  );
}

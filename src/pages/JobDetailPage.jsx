import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { OPEN_ROLES } from '../data/careersData.js';
import { jobKey, jobMatchesKey } from '../data/jobLinks.js';

const DEFAULT_TITLE = 'V5 Tech Innovations | AI, Cybersecurity, IT Consulting & Global Staffing';

function renderDescription(description) {
  const paragraphs = String(description || '')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (!paragraphs.length) return null;
  return paragraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>);
}

export default function JobDetailPage() {
  const { slug } = useParams();
  const [roles, setRoles] = useState(OPEN_ROLES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch('/api/jobs')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active) return;
        // An empty API list means every role was archived, so respect it.
        if (data && data.ok && Array.isArray(data.jobs)) setRoles(data.jobs);
        else setRoles(OPEN_ROLES);
      })
      .catch(() => {
        if (active) setRoles(OPEN_ROLES);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const job = useMemo(() => roles.find((role) => jobMatchesKey(role, slug)), [roles, slug]);

  useEffect(() => {
    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.getAttribute('content');

    if (job) {
      document.title = `${job.title} | V5 Tech Innovations`;
      metaDescription?.setAttribute(
        'content',
        String(job.shortDescription || job.summary || '').slice(0, 160)
      );
    } else {
      document.title = `Role Not Found | V5 Tech Innovations`;
    }

    return () => {
      document.title = DEFAULT_TITLE;
      if (metaDescription && previousDescription !== null) {
        metaDescription.setAttribute('content', previousDescription);
      }
    };
  }, [job]);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <p className="admin-muted">Loading role details...</p>
        </div>
      </section>
    );
  }

  if (!job || job.isActive === false) {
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
            <Link to="/careers">Careers</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Role not available</span>
          </nav>
          <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Role not available</p>
          <h1 className="page-hero-title">This role is no longer <span className="text-accent">open</span></h1>
          <p className="page-hero-lead">
            The position may have been renamed or closed. Browse our current openings and submit a general application if you would like to be considered for future roles.
          </p>
          <div className="page-hero-actions">
            <Link className="btn btn-primary" to="/careers">View All Jobs</Link>
            <Link className="btn btn-outline" to="/careers#apply">General Application</Link>
          </div>
        </div>
      </section>
    );
  }

  const applyPath = `/careers?apply=${encodeURIComponent(jobKey(job))}#apply`;
  const skills = Array.isArray(job.skills) ? job.skills : [];
  const description = job.longDescription || job.shortDescription || job.summary || '';

  return (
    <>
      <section className="page-hero job-detail-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb-a"></span>
          <span className="hero-orb hero-orb-b"></span>
        </div>
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <Link to="/careers">Careers</Link>
            <span className="breadcrumb-sep">/</span>
            <span>{job.title}</span>
          </nav>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            Open Role at V5 Tech Innovations
          </p>
          <h1 className="page-hero-title">{job.title}</h1>
          <p className="page-hero-lead">{job.shortDescription || job.summary}</p>
          <div className="job-detail-meta">
            <span className="job-detail-meta-chip">{job.location}</span>
            <span className="job-detail-meta-chip">{job.type}</span>
          </div>
          <div className="page-hero-actions">
            <Link className="btn btn-primary" to={applyPath}>
              Apply for this role
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link className="btn btn-outline" to="/careers">Back to All Jobs</Link>
          </div>
        </div>
      </section>

      <section className="section section-about">
        <div className="container job-detail-layout">
          <article className="job-detail-card">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>About the role</p>
            <h2 className="section-title">What you&rsquo;ll be <span className="text-accent">working on</span></h2>
            <div className="job-long-description">{renderDescription(description)}</div>
          </article>

          <aside className="job-detail-sidebar">
            <div className="job-detail-sidebar-card">
              <h3>Role at a glance</h3>
              <dl className="job-detail-facts">
                <div>
                  <dt>Location</dt>
                  <dd>{job.location}</dd>
                </div>
                <div>
                  <dt>Employment type</dt>
                  <dd>{job.type}</dd>
                </div>
              </dl>
              {skills.length > 0 && (
                <>
                  <h4>Key skills</h4>
                  <div className="job-skills">
                    {skills.map((skill) => (
                      <span className="staffing-spec-pill" key={skill}>{skill}</span>
                    ))}
                  </div>
                </>
              )}
              <Link className="btn btn-primary job-sidebar-apply" to={applyPath}>
                Apply Now
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

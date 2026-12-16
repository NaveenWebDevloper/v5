import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CAREERS_BENEFITS, OPEN_ROLES } from '../data/careersData.js';

const LOCATIONS = ['All', 'Sterling, VA', 'Hyderabad, India'];
const DEPARTMENTS = ['All', 'AI & Data', 'Cybersecurity', 'Engineering & Cloud', 'Staffing & RPO'];

export default function CareersPage() {
  const [locationFilter, setLocationFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    preferredLocation: 'Sterling, VA',
    resumeUrl: '',
    coverNote: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredRoles = useMemo(() => {
    return OPEN_ROLES.filter((role) => {
      const matchLoc = locationFilter === 'All' || role.location === locationFilter;
      const matchDept = deptFilter === 'All' || role.department === deptFilter;
      return matchLoc && matchDept;
    });
  }, [locationFilter, deptFilter]);

  const handleApplyClick = (roleTitle) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    setSubmitted(false);
    const applySection = document.getElementById('apply');
    if (applySection) {
      applySection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const email = formData.email.trim();
    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.role.trim()) {
      nextErrors.role = 'Please select a role or General Application.';
    }
    if (!formData.coverNote.trim() || formData.coverNote.trim().length < 10) {
      nextErrors.coverNote = 'Please share a brief summary of your experience.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '6cb43d82-538c-49e4-8740-40c6e2934598',
          subject: `[V5 Careers] ${formData.role} — ${formData.fullName}`,
          from_name: 'V5 Tech Innovations Careers',
          replyto: formData.email,
          'Submission Type': 'Job Application',
          'Submitted At': new Date().toLocaleString('en-US', {
            dateStyle: 'medium',
            timeStyle: 'short'
          }),
          'Applicant Name': formData.fullName,
          'Email Address': formData.email,
          'Contact Number': formData.phone || 'Not provided',
          'Position Applied For': formData.role,
          'Office Location': formData.preferredLocation,
          'Resume / LinkedIn Profile': formData.resumeUrl || 'Not provided',
          'Experience Summary': formData.coverNote
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) {
        setErrors({ coverNote: data.message || 'Unable to submit your application right now.' });
        return;
      }
      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        role: '',
        preferredLocation: 'Sterling, VA',
        resumeUrl: '',
        coverNote: ''
      });
      setErrors({});
    } catch {
      setErrors({
        coverNote: 'Network error while submitting. Please try again or email hr@v5tech.ai.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-orb hero-orb-a"></span>
          <span className="hero-orb hero-orb-b"></span>
        </div>
        <div className="container page-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumb-sep">/</span>
            <span>Careers</span>
          </nav>
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            Careers at V5 Tech Innovations
          </p>
          <h1 className="page-hero-title">
            Build your career in <span className="text-accent">AI, security &amp; tech</span>
          </h1>
          <p className="page-hero-lead">
            Join a growing team across Sterling, Virginia and Hyderabad, India—delivering AI, cybersecurity, cloud, and talent solutions for leading global enterprises.
          </p>
          <div className="page-hero-actions">
            <a className="btn btn-primary" href="#open-roles">
              View Open Positions
              <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="btn btn-outline" href="#apply">Submit General Application</a>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Life at V5 Tech</p>
            <h2 className="section-title">Why build your future <span className="text-accent">with us</span></h2>
          </div>

          <div className="detail-grid-3">
            {CAREERS_BENEFITS.map(([num, title, desc]) => (
              <article className="detail-card" key={num}>
                <span className="detail-card-num">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section section-about" id="open-roles">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Open Positions</p>
            <h2 className="section-title">Current <span className="text-accent">opportunities</span></h2>
            <p className="section-lead">Filter roles by location or practice area and apply directly online.</p>
          </div>

          <div className="job-filters">
            <div className="job-filter-group">
              <span className="job-filter-label">Location</span>
              <div className="job-filter-pills">
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    className={`job-filter-pill${locationFilter === loc ? ' is-active' : ''}`}
                    onClick={() => setLocationFilter(loc)}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            <div className="job-filter-group">
              <span className="job-filter-label">Department</span>
              <div className="job-filter-pills">
                {DEPARTMENTS.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    className={`job-filter-pill${deptFilter === dept ? ' is-active' : ''}`}
                    onClick={() => setDeptFilter(dept)}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredRoles.length === 0 ? (
            <div className="job-empty">
              <p>No roles match your current filter. Try resetting filters or submit a General Application below.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setLocationFilter('All');
                  setDeptFilter('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="job-grid">
              {filteredRoles.map((role) => (
                <article className="job-card" key={role.id}>
                  <div className="job-card-top">
                    <span className="job-dept-badge">{role.department}</span>
                    <span className="job-type-tag">{role.type}</span>
                  </div>
                  <h3 className="job-title">{role.title}</h3>
                  <p className="job-location">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    {role.location}
                  </p>
                  <p className="job-summary">{role.summary}</p>
                  <div className="job-skills">
                    {role.skills.map((skill) => (
                      <span className="staffing-spec-pill" key={skill}>{skill}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary job-apply-btn"
                    onClick={() => handleApplyClick(role.title)}
                  >
                    Apply Now
                    <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Application Form */}
      <section className="section section-contact" id="apply">
        <div className="container contact-layout">
          <div className="contact-intro">
            <p className="eyebrow"><span className="eyebrow-line" aria-hidden="true"></span>Apply Online</p>
            <h2 className="section-title">Submit your <span className="text-accent">application</span></h2>
            <p className="section-lead section-lead-left">
              Interested in an open role or want to be considered for upcoming projects? Send your profile directly to our HR team.
            </p>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="m22 6-10 7L2 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
                <div>
                  <span className="contact-detail-label">HR &amp; Recruiting</span>
                  <a className="contact-detail-value" href="mailto:hr@v5tech.ai">hr@v5tech.ai</a>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" stroke="currentColor" strokeWidth="1.6" /></svg>
                </span>
                <div>
                  <span className="contact-detail-label">Office Locations</span>
                  <span className="contact-detail-value">Sterling, VA (USA) &middot; Hyderabad (India)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-fullName">Full name <span className="req">*</span></label>
                  <input
                    className={`form-input${errors.fullName ? ' has-error' : ''}`}
                    type="text"
                    id="c-fullName"
                    name="fullName"
                    required
                    placeholder="Jane Smith"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                  <p className="field-error" role="status" aria-live="polite">{errors.fullName || ''}</p>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="c-email">Email address <span className="req">*</span></label>
                  <input
                    className={`form-input${errors.email ? ' has-error' : ''}`}
                    type="email"
                    id="c-email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  <p className="field-error" role="status" aria-live="polite">{errors.email || ''}</p>
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-phone">Phone number</label>
                  <input
                    className="form-input"
                    type="tel"
                    id="c-phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="c-location">Preferred location</label>
                  <div className="select-wrap">
                    <select
                      className="form-input form-select"
                      id="c-location"
                      name="preferredLocation"
                      value={formData.preferredLocation}
                      onChange={handleChange}
                    >
                      <option value="Sterling, VA">Sterling, VA (USA)</option>
                      <option value="Hyderabad, India">Hyderabad, India</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-role">Role applying for <span className="req">*</span></label>
                  <div className="select-wrap">
                    <select
                      className={`form-input form-select${errors.role ? ' has-error' : ''}`}
                      id="c-role"
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select a role</option>
                      {OPEN_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>{r.title}</option>
                      ))}
                      <option value="General Application">General Application</option>
                    </select>
                  </div>
                  <p className="field-error" role="status" aria-live="polite">{errors.role || ''}</p>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="c-resumeUrl">LinkedIn / Resume link</label>
                  <input
                    className="form-input"
                    type="url"
                    id="c-resumeUrl"
                    name="resumeUrl"
                    placeholder="https://linkedin.com/in/... or Drive link"
                    value={formData.resumeUrl}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="c-coverNote">Experience summary / Cover note <span className="req">*</span></label>
                <textarea
                  className={`form-input form-textarea${errors.coverNote ? ' has-error' : ''}`}
                  id="c-coverNote"
                  name="coverNote"
                  rows="5"
                  required
                  placeholder="Briefly share your core skills, years of experience, and availability..."
                  value={formData.coverNote}
                  onChange={handleChange}
                />
                <p className="field-error" role="status" aria-live="polite">{errors.coverNote || ''}</p>
              </div>

              <p className="form-note">
                <span className="req">*</span> Required fields. By applying, you agree to our{' '}
                <Link className="inline-wa-link" to="/privacy-policy">Privacy Policy</Link>.
              </p>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-submit" disabled={submitting}>
                  <span className="btn-submit-text">{submitting ? 'Submitting...' : 'Submit Application'}</span>
                  <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>

              {submitted && (
                <div className="form-feedback form-feedback-success show" role="status" aria-live="polite">
                  <div className="feedback-icon" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                      <path d="m8 12 3 3 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <strong>Thank you for applying to V5 Tech Innovations.</strong>
                    <p>Our HR team will review your application and respond if your profile matches our current openings.</p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}


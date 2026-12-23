import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CAREERS_BENEFITS, OPEN_ROLES } from '../data/careersData.js';
import { jobDetailPath, jobMatchesKey } from '../data/jobLinks.js';
import { USA_OFFICE_ADDRESS } from '../data/companyInfo.js';
import { DEFAULT_JOB_LOCATIONS, normalizeJobLocations } from '../data/jobLocations.js';
import { submitWeb3FormsJobApplication } from '../data/web3forms.js';

const MAX_RESUME_SIZE = 3 * 1024 * 1024;

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || '').split(',')[1] || '');
    reader.onerror = () => reject(new Error('Unable to read the selected resume file.'));
    reader.readAsDataURL(file);
  });
}

export default function CareersPage() {
  const location = useLocation();
  const params = useParams();
  const [roles, setRoles] = useState(OPEN_ROLES);
  const [rolesLoaded, setRolesLoaded] = useState(false);
  const [locations, setLocations] = useState([...DEFAULT_JOB_LOCATIONS]);
  const [locationFilter, setLocationFilter] = useState('All');
  const [applyNotice, setApplyNotice] = useState('');
  const handledApplyRef = useRef('');
  const resumeFileInputRef = useRef(null);

  const requestedJobKey = useMemo(() => {
    const search = new URLSearchParams(location.search);
    return String(search.get('apply') || params.jobKey || '').trim();
  }, [location.search, params.jobKey]);

  useEffect(() => {
    fetch('/api/jobs')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        // The API is the source of truth, including when it returns an empty
        // list (e.g. the admin archived every role). OPEN_ROLES stays as the
        // fallback only when the request itself fails.
        if (data && data.ok && Array.isArray(data.jobs)) {
          setRoles(data.jobs);
        }
      })
      .catch(() => {})
      .finally(() => setRolesLoaded(true));
  }, []);

  useEffect(() => {
    fetch('/api/job-locations')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.ok && Array.isArray(data.locations)) {
          setLocations(normalizeJobLocations(data.locations));
        }
      })
      .catch(() => {});
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    preferredLocation: DEFAULT_JOB_LOCATIONS[0],
    linkedinUrl: '',
    resumeFile: null
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredRoles = useMemo(() => {
    return roles.filter(
      (role) => locationFilter === 'All' || role.location === locationFilter
    );
  }, [roles, locationFilter]);

  // Include live job locations so a role never disappears from the filter
  // list after its location is removed from the managed options.
  const filterLocations = useMemo(() => {
    const liveLocations = roles
      .map((role) => String(role.location || '').trim())
      .filter(Boolean);
    return ['All', ...normalizeJobLocations([...locations, ...liveLocations])];
  }, [locations, roles]);

  useEffect(() => {
    if (locationFilter !== 'All' && !filterLocations.includes(locationFilter)) {
      setLocationFilter('All');
    }
  }, [filterLocations, locationFilter]);

  useEffect(() => {
    if (locations.length && !locations.includes(formData.preferredLocation)) {
      setFormData((prev) => ({ ...prev, preferredLocation: locations[0] }));
    }
  }, [locations, formData.preferredLocation]);

  const scrollToApply = (behavior = 'smooth') => {
    const applySection = document.getElementById('apply');
    if (!applySection) return;
    window.dispatchEvent(
      new CustomEvent('v5:scroll-to', {
        detail: { id: 'apply', offset: -80, immediate: behavior === 'auto' }
      })
    );
  };

  const handleApplyClick = (roleTitle) => {
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    setApplyNotice('');
    setSubmitted(false);
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollToApply(prefersReduced ? 'auto' : 'smooth');
  };

  useEffect(() => {
    if (!requestedJobKey || !rolesLoaded) return;
    if (handledApplyRef.current === requestedJobKey.toLowerCase()) return;
    handledApplyRef.current = requestedJobKey.toLowerCase();

    const matched = roles.find((role) => jobMatchesKey(role, requestedJobKey));
    if (matched) {
      setFormData((prev) => ({ ...prev, role: matched.title }));
      setApplyNotice(`Applying for ${matched.title}.`);
    } else {
      setApplyNotice('This job link is no longer available. You can submit a General Application below.');
      setFormData((prev) => (prev.role ? prev : { ...prev, role: 'General Application' }));
    }

    let timer = null;
    const rafId = window.requestAnimationFrame(() => {
      timer = window.setTimeout(() => scrollToApply('auto'), 60);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      if (timer) window.clearTimeout(timer);
    };
  }, [requestedJobKey, roles, rolesLoaded]);

  useEffect(() => {
    if (!requestedJobKey || !rolesLoaded) return;
    const matched = roles.find((role) => jobMatchesKey(role, requestedJobKey));
    if (matched) {
      document.title = `Apply for ${matched.title} | V5 Tech Innovations`;
    }
    return () => {
      document.title = 'V5 Tech Innovations | AI, Cybersecurity, IT Consulting & Global Staffing';
    };
  }, [requestedJobKey, roles, rolesLoaded]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleResumeFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, resumeFile: file }));
    if (errors.resumeFile) {
      setErrors((prev) => ({ ...prev, resumeFile: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your name.';
    }
    const email = formData.email.trim();
    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    }
    if (!formData.role.trim()) {
      nextErrors.role = 'Please select a role or General Application.';
    }
    if (!formData.resumeFile) {
      nextErrors.resumeFile = 'Please upload your resume.';
    } else {
      const extension = formData.resumeFile.name.split('.').pop()?.toLowerCase();
      if (!['pdf', 'doc', 'docx'].includes(extension)) {
        nextErrors.resumeFile = 'Please upload a PDF, DOC, or DOCX file.';
      } else if (formData.resumeFile.size > MAX_RESUME_SIZE) {
        nextErrors.resumeFile = 'Resume files must be 3 MB or smaller.';
      } else if (formData.resumeFile.size === 0) {
        nextErrors.resumeFile = 'The selected resume file is empty.';
      }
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
      const resumeFile = formData.resumeFile
        ? {
            fileName: formData.resumeFile.name,
            contentType: formData.resumeFile.type,
            data: await fileToBase64(formData.resumeFile)
          }
        : null;
      const resp = await fetch('/api/job-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          role: formData.role,
          preferredLocation: formData.preferredLocation,
          linkedinUrl: formData.linkedinUrl,
          resumeFile
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setErrors({ form: data.error || 'Unable to submit your application right now.' });
        return;
      }
      if (data.emailNotificationStatus !== 'sent') {
        const emailResult = await submitWeb3FormsJobApplication({
          ...formData,
          resumeFileName: formData.resumeFile?.name || ''
        });
        if (!emailResult.ok) {
          console.error('Web3Forms job application notification failed:', emailResult.error);
        }
      }
      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        role: '',
        preferredLocation: locations[0] || DEFAULT_JOB_LOCATIONS[0],
        linkedinUrl: '',
        resumeFile: null
      });
      if (resumeFileInputRef.current) resumeFileInputRef.current.value = '';
      setErrors({});
    } catch (error) {
      setErrors({
        form: error.message || 'Network error while submitting. Please try again or email hr@v5tech.ai.'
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
            <p className="section-lead">Filter roles by location, explore the full job details, and apply directly online.</p>
          </div>

          <div className="job-filters">
            <div className="job-filter-group">
              <span className="job-filter-label">Location</span>
              <div className="job-filter-pills">
                {filterLocations.map((loc) => (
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
          </div>

          {filteredRoles.length === 0 ? (
            <div className="job-empty">
              <p>No roles match your current filter. Try resetting filters or submit a General Application below.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setLocationFilter('All')}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="job-grid">
              {filteredRoles.map((role) => {
                const jobKey = role.slug || role.id;
                const detailPath = jobDetailPath(role);
                return (
                <article className="job-card" key={role.id || role.slug || role.title} id={jobKey ? `job-${jobKey}` : undefined}>
                  <div className="job-card-top">
                    <span className="job-open-badge">Open Role</span>
                    <span className="job-type-tag">{role.type}</span>
                  </div>
                  <h3 className="job-title">
                    <Link className="job-title-link" to={detailPath}>{role.title}</Link>
                  </h3>
                  <p className="job-location">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="1.8" />
                      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                    {role.location}
                  </p>
                  <p className="job-short-description">{role.shortDescription || role.summary}</p>
                  <div className="job-skills">
                    {(Array.isArray(role.skills) ? role.skills : []).map((skill) => (
                      <span className="staffing-spec-pill" key={skill}>{skill}</span>
                    ))}
                  </div>
                  <div className="job-card-actions">
                    <Link className="btn btn-outline job-details-btn" to={detailPath}>
                      View Details
                      <svg className="btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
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
                  </div>
                </article>
                );
              })}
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
                  <span className="contact-detail-value">{USA_OFFICE_ADDRESS} &middot; Hyderabad (India)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            {applyNotice && (
              <div className={`form-feedback ${applyNotice.startsWith('This job link') ? 'form-feedback-error' : 'form-feedback-success'} show job-apply-notice`} role="status" aria-live="polite">
                <p className="feedback-title">{applyNotice.startsWith('This job link') ? 'Job link unavailable' : 'Role selected'}</p>
                <p className="feedback-text">{applyNotice}</p>
              </div>
            )}
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-fullName">Name <span className="req">*</span></label>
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
                  <label className="form-label" htmlFor="c-phone">Phone number <span className="req">*</span></label>
                  <input
                    className={`form-input${errors.phone ? ' has-error' : ''}`}
                    type="tel"
                    id="c-phone"
                    name="phone"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  <p className="field-error" role="status" aria-live="polite">{errors.phone || ''}</p>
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
                      {locations.map((loc) => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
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
                      {roles.map((r) => (
                        <option key={r.id || r.slug || r.title} value={r.title}>{r.title}</option>
                      ))}
                      {formData.role &&
                        formData.role !== 'General Application' &&
                        !roles.some((r) => r.title === formData.role) && (
                          <option value={formData.role}>{formData.role}</option>
                        )}
                      <option value="General Application">General Application</option>
                    </select>
                  </div>
                  <p className="field-error" role="status" aria-live="polite">{errors.role || ''}</p>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="c-linkedinUrl">LinkedIn profile URL</label>
                  <input
                    className="form-input"
                    type="url"
                    id="c-linkedinUrl"
                    name="linkedinUrl"
                    placeholder="https://linkedin.com/in/..."
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="c-resumeFile">Resume file</label>
                  <input
                    className={`form-input${errors.resumeFile ? ' has-error' : ''}`}
                    type="file"
                    id="c-resumeFile"
                    name="resumeFile"
                    required
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    ref={resumeFileInputRef}
                    onChange={handleResumeFileChange}
                  />
                  <p className="form-note">Required. PDF, DOC, or DOCX; maximum 3 MB.</p>
                  <p className="field-error" role="status" aria-live="polite">{errors.resumeFile || ''}</p>
                </div>
              </div>

              <p className="field-error" role="status" aria-live="polite">{errors.form || ''}</p>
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


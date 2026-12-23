import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useServices } from '../context/ServicesContext.jsx';
import { submitWeb3FormsEnquiry } from '../data/web3forms.js';

export default function EnquiryForm() {
  const location = useLocation();
  const { services } = useServices();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    botcheck: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailNotice, setEmailNotice] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const preService = params.get('service');
    if (preService) {
      setFormData((prev) => ({ ...prev, service: preService }));
    }
  }, [location.search, location.key]);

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
      nextErrors.fullName = 'Please enter your name.';
    }
    const email = formData.email.trim();
    if (!email) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your contact number.';
    }
    if (!formData.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }
    const msg = formData.message.trim();
    if (!msg) {
      nextErrors.message = 'Please tell us a bit about how we can help.';
    } else if (msg.length < 10) {
      nextErrors.message = 'Please add a few more details so we can assist you better.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(false);
    setEmailNotice('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const resp = await fetch('/api/service-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setErrors({ message: data.error || 'Unable to send your enquiry right now.' });
        return;
      }

      // MongoDB is the source of truth. If server-side SMTP did not send the
      // email, fall back to Web3Forms so the admin still gets notified.
      if (data.emailNotificationStatus !== 'sent') {
        const emailResult = await submitWeb3FormsEnquiry(formData);
        if (!emailResult.ok) {
          console.error('Web3Forms notification failed:', emailResult.error);
          setEmailNotice(
            emailResult.skipped
              ? 'Your enquiry was saved, but email notifications are not configured yet.'
              : 'Your enquiry was saved, but the email notification could not be sent.'
          );
        }
      }

      setSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        service: '',
        message: '',
        botcheck: ''
      });
      setErrors({});
    } catch {
      setErrors({
        message: 'Network error while sending your enquiry. Please try again or email hr@v5tech.ai.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="enquiry-form" id="enquiry-form" onSubmit={handleSubmit} noValidate>
      <input
        className="web3forms-botcheck"
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: 'none' }}
        value={formData.botcheck}
        onChange={handleChange}
      />
      <div className="form-row">
        <div className="form-field">
          <label className="form-label" htmlFor="fullName">Name <span className="req">*</span></label>
          <input
            className={`form-input${errors.fullName ? ' has-error' : ''}`}
            type="text"
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            placeholder="Jane Smith"
            value={formData.fullName}
            onChange={handleChange}
          />
          <p className="field-error" role="status" aria-live="polite">{errors.fullName || ''}</p>
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="email">Email <span className="req">*</span></label>
          <input
            className={`form-input${errors.email ? ' has-error' : ''}`}
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
          />
          <p className="field-error" role="status" aria-live="polite">{errors.email || ''}</p>
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label className="form-label" htmlFor="phone">Contact number <span className="req">*</span></label>
          <input
            className={`form-input${errors.phone ? ' has-error' : ''}`}
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            required
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={handleChange}
          />
          <p className="field-error" role="status" aria-live="polite">{errors.phone || ''}</p>
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="service">Service required <span className="req">*</span></label>
          <div className="select-wrap">
            <select
              className={`form-input form-select${errors.service ? ' has-error' : ''}`}
              id="service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
            >
              <option value="" disabled>Select a service</option>
              {services.map((service) => (
                <option key={service.id || service.slug} value={service.name}>{service.name}</option>
              ))}
              <option value="Other">Other / Not sure</option>
              {formData.service &&
                formData.service !== 'Other' &&
                !services.some((service) => service.name === formData.service) && (
                  <option value={formData.service}>{formData.service}</option>
                )}
            </select>
          </div>
          <p className="field-error" role="status" aria-live="polite">{errors.service || ''}</p>
        </div>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="message">Message <span className="req">*</span></label>
        <textarea
          className={`form-input form-textarea${errors.message ? ' has-error' : ''}`}
          id="message"
          name="message"
          rows="5"
          required
          placeholder="Tell us about your AI, cybersecurity, staffing, or IT consulting requirements..."
          value={formData.message}
          onChange={handleChange}
        />
        <p className="field-error" role="status" aria-live="polite">{errors.message || ''}</p>
      </div>

      <p className="form-note">
        <span className="req">*</span> Required fields. By submitting, you agree to our{' '}
        <Link className="inline-wa-link" to="/terms-of-use">Terms of Use</Link> and{' '}
        <Link className="inline-wa-link" to="/privacy-policy">Privacy Policy</Link>.
      </p>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-submit" disabled={submitting}>
          <span className="btn-submit-text">{submitting ? 'Sending...' : 'Send Enquiry'}</span>
          <svg className="btn-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="form-actions-hint">
          Or email us directly at <a className="inline-wa-link" href="mailto:hr@v5tech.ai">hr@v5tech.ai</a>.
        </p>
      </div>

      {submitted && (
        <div className="form-feedback form-feedback-success show" id="form-success" role="status" aria-live="polite">
          <div className="feedback-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="m8 12 3 3 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <strong>Thank you for contacting V5 Tech Innovations.</strong>
            <p>Our team will respond within one business day.</p>
            {emailNotice && <p className="form-note">{emailNotice}</p>}
          </div>
        </div>
      )}
    </form>
  );
}


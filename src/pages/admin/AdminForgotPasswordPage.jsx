import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminForgotPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !recoveryKey.trim()) {
      setError('Please enter both your admin email and recovery key.');
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch('/api/admin/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          recoveryKey: recoveryKey.trim()
        })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setError(data.error || 'Unable to verify recovery key.');
        return;
      }
      navigate(`/admin/reset-password?token=${encodeURIComponent(data.resetToken)}`);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-auth-section">
      <div className="container admin-auth-wrap">
        <div className="admin-auth-card">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            Account Recovery
          </p>
          <h1 className="admin-auth-title">Reset Admin Password</h1>
          <p className="admin-auth-sub">
            Enter your admin email and your configured <code>ADMIN_RECOVERY_KEY</code> to generate a one-time reset token.
          </p>

          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label className="form-label" htmlFor="rec-email">Admin Email <span className="req">*</span></label>
              <input
                className="form-input"
                id="rec-email"
                type="email"
                required
                placeholder="hr@v5tech.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="rec-key">Recovery Key <span className="req">*</span></label>
              <input
                className="form-input"
                id="rec-key"
                type="password"
                required
                placeholder="Enter ADMIN_RECOVERY_KEY"
                value={recoveryKey}
                onChange={(e) => setRecoveryKey(e.target.value)}
              />
            </div>

            {error && <p className="field-error" role="alert">{error}</p>}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>

            <div className="admin-auth-links">
              <Link to="/admin/login">Back to Sign In</Link>
              <Link to="/">Website</Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}


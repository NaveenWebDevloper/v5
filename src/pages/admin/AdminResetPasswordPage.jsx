import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function AdminResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const tokenFromUrl = new URLSearchParams(location.search).get('token') || '';

  const [token, setToken] = useState(tokenFromUrl);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!token.trim()) {
      setError('Reset token is missing.');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch('/api/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: token.trim(), newPassword })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setError(data.error || 'Unable to reset password.');
        return;
      }
      setSuccess('Password updated! Redirecting to login...');
      window.setTimeout(() => navigate('/admin/login', { replace: true }), 1400);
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
            Set New Password
          </p>
          <h1 className="admin-auth-title">Create New Password</h1>
          <p className="admin-auth-sub">Enter a strong new password (at least 8 characters).</p>

          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            {!tokenFromUrl && (
              <div className="form-field">
                <label className="form-label" htmlFor="reset-token">Reset Token <span className="req">*</span></label>
                <input
                  className="form-input"
                  id="reset-token"
                  type="text"
                  required
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                />
              </div>
            )}

            <div className="form-field">
              <label className="form-label" htmlFor="new-pass">New Password <span className="req">*</span></label>
              <input
                className="form-input"
                id="new-pass"
                type="password"
                required
                placeholder="Minimum 8 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="confirm-pass">Confirm Password <span className="req">*</span></label>
              <input
                className="form-input"
                id="confirm-pass"
                type="password"
                required
                placeholder="Re-enter new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {error && <p className="field-error" role="alert">{error}</p>}
            {success && (
              <div className="form-feedback form-feedback-success show" role="status">
                <strong>{success}</strong>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Updating...' : 'Update Password'}
            </button>

            <div className="admin-auth-links">
              <Link to="/admin/login">Back to Sign In</Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}


import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/admin/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.ok) {
          navigate('/admin', { replace: true });
        }
      })
      .catch(() => {});
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setError(data.error || 'Invalid credentials.');
        return;
      }
      navigate('/admin', { replace: true });
    } catch {
      setError('Network error while signing in. Please try again.');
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
            V5 Tech Admin
          </p>
          <h1 className="admin-auth-title">Admin Sign In</h1>
          <p className="admin-auth-sub">
            Sign in to post jobs, review job requests, and manage service enquiries.
          </p>

          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label className="form-label" htmlFor="admin-email">Admin Email <span className="req">*</span></label>
              <input
                className="form-input"
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                placeholder="hr@v5tech.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label className="form-label" htmlFor="admin-password">Password <span className="req">*</span></label>
              <div className="admin-pass-wrap">
                <input
                  className="form-input"
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="admin-pass-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {error && <p className="field-error" role="alert">{error}</p>}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="admin-auth-links">
              <Link to="/admin/forgot-password">Forgot password?</Link>
              <Link to="/">Back to website</Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}


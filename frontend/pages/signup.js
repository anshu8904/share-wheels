import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { signup } from '../lib/auth';

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'rider' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const setRole      = (role) => setForm({ ...form, role });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    setError('');
    setLoading(true);
    try {
      await signup(form.email, form.password, form.name, form.role);
      router.push('/dashboard');
    } catch (err) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth\/.*\)/, '').trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head><title>Sign Up – ShareWheels</title></Head>

      <div className="auth-page">
        <div className="orb orb-purple" style={{ width: 500, height: 500, top: -100, right: -120 }} />
        <div className="orb orb-cyan"   style={{ width: 380, height: 380, bottom: -60, left: -80 }} />

        <div className="auth-card anim-fadeUp" style={{ maxWidth: 480 }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🚗</div>
            <h1 className="auth-title">Create account</h1>
            <p className="text-muted text-sm">Join ShareWheels and start saving on every trip</p>
          </div>

          <div className="divider" />

          {error && <div className="alert alert-error mb-16">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Role selector */}
            <div className="form-group">
              <label className="form-label">I want to join as</label>
              <div className="role-selector">
                <button
                  type="button"
                  id="role-driver"
                  className={`role-option${form.role === 'driver' ? ' selected' : ''}`}
                  onClick={() => setRole('driver')}
                >
                  <div className="role-icon">🚙</div>
                  <div className="role-label">Driver</div>
                  <div className="role-desc">Offer seats & earn</div>
                </button>
                <button
                  type="button"
                  id="role-rider"
                  className={`role-option${form.role === 'rider' ? ' selected' : ''}`}
                  onClick={() => setRole('rider')}
                >
                  <div className="role-icon">🧑‍💼</div>
                  <div className="role-label">Rider</div>
                  <div className="role-desc">Join rides & save</div>
                </button>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="name">Full name</label>
              <input
                id="name"
                className="form-input"
                type="text"
                name="name"
                placeholder="Ravi Kumar"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email address</label>
              <input
                id="email"
                className="form-input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                id="password"
                className="form-input"
                type="password"
                name="password"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
              />
            </div>

            <button
              id="signup-btn"
              className="btn btn-primary btn-full btn-lg"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Creating account…' : '✨ Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            Already have an account? <Link href="/login">Log in</Link>
          </div>
          <div className="auth-footer" style={{ marginTop: 8 }}>
            <Link href="/" style={{ color: 'var(--dim)' }}>← Back to home</Link>
          </div>
        </div>
      </div>
    </>
  );
}

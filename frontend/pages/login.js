import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { login } from '../lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm]   = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      router.push('/dashboard');
    } catch (err) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth\/.*\)/, '').trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head><title>Login – ShareWheels</title></Head>

      <div className="auth-page">
        {/* Background orbs */}
        <div className="orb orb-purple" style={{ width: 450, height: 450, top: -80, left: -100 }} />
        <div className="orb orb-cyan"   style={{ width: 350, height: 350, bottom: -80, right: -80 }} />

        <div className="auth-card anim-fadeUp">
          {/* Brand */}
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>🚗</div>
            <h1 className="auth-title">Welcome back</h1>
            <p className="text-muted text-sm">Log in to your ShareWheels account</p>
          </div>

          <div className="divider" />

          {error && <div className="alert alert-error mb-16">{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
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
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              id="login-btn"
              className="btn btn-primary btn-full btn-lg"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in…' : '🔑 Login'}
            </button>
          </form>

          <div className="auth-footer">
            Don&apos;t have an account?{' '}
            <Link href="/signup">Sign up free</Link>
          </div>
          <div className="auth-footer" style={{ marginTop: 8 }}>
            <Link href="/" style={{ color: 'var(--dim)' }}>← Back to home</Link>
          </div>
        </div>
      </div>
    </>
  );
}

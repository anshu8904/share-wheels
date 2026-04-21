import Head from 'next/head';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from './_app';
import { logout } from '../lib/auth';

const driverActions = [
  { icon: '➕', label: 'Create a Ride',   desc: 'Offer your empty seats', href: '/create-ride', primary: true },
  { icon: '🚗', label: 'My Active Rides', desc: 'Manage rides you posted', href: '/rides' },
];

const riderActions = [
  { icon: '🔍', label: 'Find a Ride',    desc: 'Browse available rides',    href: '/rides', primary: true },
  { icon: '📋', label: 'My Bookings',    desc: 'Rides you have joined',     href: '/rides' },
];

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const router = useRouter();

  // Redirect if not logged in
  useEffect(() => {
    if (user === null) router.push('/login');
  }, [user, router]);

  if (user === undefined || !profile) {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div className="spinner" /></div>;
  }

  const isDriver = profile.role === 'driver';
  const actions  = isDriver ? driverActions : riderActions;

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <>
      <Head><title>Dashboard – ShareWheels</title></Head>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/"><span className="navbar-brand">🚗 ShareWheels</span></Link>
          <div className="navbar-links">
            <Link href="/rides"><button className="btn btn-ghost btn-sm">All Rides</button></Link>
            <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <div className="page container" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="orb orb-purple" style={{ width: 400, height: 400, top: -60, right: -100 }} />

        {/* Welcome header */}
        <div className="anim-fadeUp" style={{ marginBottom: 40 }}>
          <div className="badge badge-primary mb-8" style={{ display: 'inline-flex' }}>
            {isDriver ? '🚙 Driver' : '🧑‍💼 Rider'}
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2.2rem', fontWeight: 800, marginTop: 10 }}>
            Welcome, {profile.name}! 👋
          </h1>
          <p className="text-muted" style={{ marginTop: 6 }}>
            {isDriver
              ? 'Create rides, manage your passengers, and share costs automatically.'
              : 'Find available rides, join them, and pay your fair share after the trip.'}
          </p>
        </div>

        {/* Action cards */}
        <div className="grid-2" style={{ maxWidth: 700, marginBottom: 40 }}>
          {actions.map((a, i) => (
            <Link key={i} href={a.href}>
              <div
                className="card anim-fadeUp"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  cursor: 'pointer',
                  border: a.primary ? '1px solid rgba(124,58,237,0.4)' : undefined,
                  background: a.primary ? 'linear-gradient(135deg, rgba(124,58,237,0.18), rgba(6,182,212,0.1))' : undefined,
                }}
              >
                <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>{a.icon}</div>
                <div className="card-title">{a.label}</div>
                <div className="card-sub mt-8">{a.desc}</div>
                {a.primary && (
                  <div style={{ marginTop: 16 }}>
                    <span className="btn btn-primary btn-sm">{isDriver ? 'Post Ride →' : 'Browse →'}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Profile card */}
        <div className="card anim-fadeUp anim-delay2" style={{ maxWidth: 420 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 54, height: 54, borderRadius: '50%',
              background: 'var(--gradient)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.4rem', fontWeight: 700, flexShrink: 0,
            }}>
              {profile.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <div className="fw-600">{profile.name}</div>
              <div className="text-muted text-sm">{profile.email}</div>
              <div className="mt-8">
                <span className={`badge badge-${isDriver ? 'primary' : 'success'}`}>
                  {isDriver ? '🚙 Driver' : '🧑‍💼 Rider'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

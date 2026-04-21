import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from './_app';

const features = [
  { icon: '💸', title: 'No Upfront Pricing', desc: 'Costs are calculated after the trip — fuel + tolls split fairly.' },
  { icon: '⛽', title: 'Fuel Cost Formula', desc: 'Distance ÷ Mileage × Fuel Price = exact fuel spend, always accurate.' },
  { icon: '🛣️', title: 'Auto Toll Detection', desc: 'Toll charges detected by route and added to the total automatically.' },
  { icon: '📱', title: 'UPI Payment', desc: 'Riders pay their share directly via UPI deep-link — instant & simple.' },
];

const stats = [
  { value: '72 km', label: 'Avg trip distance' },
  { value: '₹129', label: 'Avg cost per rider' },
  { value: '3x', label: 'Cheaper than solo' },
];

export default function HomePage() {
  const { user, profile } = useAuth();
  const router = useRouter();

  const handleGetStarted = () => {
    if (user) router.push('/dashboard');
    else router.push('/signup');
  };

  return (
    <>
      <Head>
        <title>ShareWheels – Smarter Carpooling</title>
      </Head>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <span className="navbar-brand">🚗 ShareWheels</span>
          <div className="navbar-links">
            {user ? (
              <>
                <Link href="/dashboard"><button className="btn btn-ghost">Dashboard</button></Link>
                <Link href="/rides"><button className="btn btn-primary btn-sm">Find Rides</button></Link>
              </>
            ) : (
              <>
                <Link href="/login"><button className="btn btn-ghost">Login</button></Link>
                <Link href="/signup"><button className="btn btn-primary btn-sm">Sign Up</button></Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '100px 24px 80px' }}>
        {/* Orbs */}
        <div className="orb orb-purple" style={{ width: 500, height: 500, top: -100, left: -120 }} />
        <div className="orb orb-cyan"   style={{ width: 400, height: 400, top: 0, right: -100 }} />

        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="badge badge-primary mb-16 anim-fadeUp" style={{ display: 'inline-flex', margin: '0 auto 20px' }}>
            🌿 Eco-friendly · Affordable · Fair
          </div>
          <h1
            className="anim-fadeUp anim-delay1"
            style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(2.4rem,5vw,4rem)', fontWeight: 800, lineHeight: 1.18, marginBottom: 24 }}
          >
            Share the road,{' '}
            <span className="text-gradient">split the cost</span>
          </h1>
          <p
            className="anim-fadeUp anim-delay2"
            style={{ fontSize: '1.15rem', color: 'var(--muted)', maxWidth: 520, margin: '0 auto 40px', lineHeight: 1.7 }}
          >
            Post-trip cost splitting with automatic fuel & toll calculation.
            Drivers offer seats, riders join, everyone pays fair.
          </p>
          <div className="anim-fadeUp anim-delay3" style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={handleGetStarted}>
              🚀 Get Started Free
            </button>
            <Link href="/rides">
              <button className="btn btn-secondary btn-lg">Browse Rides</button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 24px 70px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {stats.map((s, i) => (
            <div key={i} className="stat-box anim-fadeUp" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stat-value text-gradient">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '0 24px 100px' }}>
        <div className="container">
          <h2 className="text-center" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '1.9rem', fontWeight: 700, marginBottom: 48 }}>
            Why <span className="text-gradient">ShareWheels</span>?
          </h2>
          <div className="grid-2">
            {features.map((f, i) => (
              <div key={i} className="card anim-fadeUp" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ fontSize: '2.2rem', marginBottom: 14 }}>{f.icon}</div>
                <div className="card-title">{f.title}</div>
                <div className="card-sub mt-8">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '0 24px 80px' }}>
        <div
          style={{
            maxWidth: 800, margin: '0 auto',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(6,182,212,0.2) 100%)',
            border: '1px solid rgba(124,58,237,0.3)',
            borderRadius: 24, padding: '52px 40px', textAlign: 'center',
          }}
        >
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2rem', fontWeight: 700, marginBottom: 12 }}>
            Ready to save on every trip?
          </h2>
          <p style={{ color: 'var(--muted)', marginBottom: 28 }}>Join as a driver or rider and start sharing costs today.</p>
          <button className="btn btn-primary btn-lg" onClick={handleGetStarted}>
            🚗 Start Now — It's Free
          </button>
        </div>
      </section>

      <footer style={{ textAlign: 'center', padding: '24px', color: 'var(--dim)', borderTop: '1px solid var(--border)', fontSize: '0.88rem' }}>
        © 2025 ShareWheels · Cost-sharing carpooling platform
      </footer>
    </>
  );
}

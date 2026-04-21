import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { useAuth } from './_app';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function RidesPage() {
  const { user, profile } = useAuth();
  const router = useRouter();

  const [rides, setRides]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [search, setSearch]     = useState('');

  useEffect(() => {
    fetchRides();
  }, []);

  const fetchRides = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API}/api/rides`);
      setRides(data);
    } catch {
      setError('Could not load rides. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const filtered = rides.filter(r =>
    r.source?.toLowerCase().includes(search.toLowerCase()) ||
    r.destination?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Head><title>Available Rides – ShareWheels</title></Head>

      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/"><span className="navbar-brand">🚗 ShareWheels</span></Link>
          <div className="navbar-links">
            {user && profile?.role === 'driver' && (
              <Link href="/create-ride"><button className="btn btn-primary btn-sm">+ Post Ride</button></Link>
            )}
            {user
              ? <Link href="/dashboard"><button className="btn btn-ghost btn-sm">Dashboard</button></Link>
              : <Link href="/login"><button className="btn btn-ghost btn-sm">Login</button></Link>
            }
          </div>
        </div>
      </nav>

      <div className="page container">
        {/* Header */}
        <div className="anim-fadeUp" style={{ marginBottom: 32 }}>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>
            🔍 Available Rides
          </h1>
          <p className="text-muted">Find a ride, join it, and split costs after the trip.</p>
        </div>

        {/* Search */}
        <div className="anim-fadeUp anim-delay1" style={{ maxWidth: 460, marginBottom: 32 }}>
          <input
            id="ride-search"
            className="form-input"
            placeholder="🔍  Search by city, e.g. Hyderabad…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Error */}
        {error && <div className="alert alert-error mb-24">{error}</div>}

        {/* Loading */}
        {loading && <div className="spinner" />}

        {/* Empty */}
        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🚘</div>
            <h3>No rides found</h3>
            <p>{search ? 'Try a different city name.' : 'No active rides right now. Check back soon!'}</p>
            {user && profile?.role === 'driver' && (
              <Link href="/create-ride">
                <button className="btn btn-primary mt-16">+ Post the First Ride</button>
              </Link>
            )}
          </div>
        )}

        {/* Rides grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid-2" style={{ gap: 18 }}>
            {filtered.map((ride, i) => (
              <Link key={ride.id} href={`/ride/${ride.id}`}>
                <div className="ride-card anim-fadeUp" style={{ animationDelay: `${i * 0.07}s` }}>
                  {/* Route */}
                  <div className="ride-route">
                    <span>{ride.source}</span>
                    <span className="ride-route-arrow">→</span>
                    <span>{ride.destination}</span>
                  </div>

                  {/* Meta */}
                  <div className="ride-meta" style={{ marginBottom: 16 }}>
                    <span className="badge badge-primary">🚙 {ride.vehicleType || 'car'}</span>
                    <span className="badge badge-success">💺 {ride.availableSeats} seats</span>
                    <span className="badge badge-muted">⛽ {ride.mileage} km/l</span>
                  </div>

                  <div className="divider" style={{ margin: '12px 0' }} />

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'var(--gradient)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.85rem', fontWeight: 700,
                      }}>
                        {ride.driverName?.[0]?.toUpperCase()}
                      </div>
                      <span className="text-sm">{ride.driverName}</span>
                    </div>
                    <span className="btn btn-primary btn-sm">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

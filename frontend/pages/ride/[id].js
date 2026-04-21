import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { useAuth } from '../_app';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function RideDetailPage() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const { id }  = router.query;

  const [ride, setRide]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [joining, setJoining]   = useState(false);
  const [distance, setDistance] = useState('');
  const [completing, setCompleting] = useState(false);
  const [msg, setMsg]           = useState('');

  useEffect(() => {
    if (id) fetchRide();
  }, [id]);

  const fetchRide = async () => {
    try {
      const { data } = await axios.get(`${API}/api/rides/${id}`);
      setRide(data);
    } catch {
      setError('Ride not found.');
    } finally {
      setLoading(false);
    }
  };

  // Phase 4 – Join ride
  const handleJoin = async () => {
    if (!user) return router.push('/login');
    setJoining(true); setError(''); setMsg('');
    try {
      await axios.patch(`${API}/api/rides/${id}/join`, {
        userId:   user.uid,
        userName: profile?.name || user.email,
      });
      setMsg('✅ You have joined the ride!');
      fetchRide();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setJoining(false);
    }
  };

  // Driver completes ride → go to cost summary
  const handleComplete = async () => {
    if (!distance || isNaN(distance)) return setError('Please enter the trip distance in km.');
    setCompleting(true); setError('');
    try {
      await axios.patch(`${API}/api/rides/${id}/complete`, { distance: Number(distance) });
      router.push(`/cost-summary/${id}`);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
      setCompleting(false);
    }
  };

  if (loading) return <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}><div className="spinner" /></div>;

  const isDriver   = user && ride && ride.driverId === user.uid;
  const hasJoined  = user && ride?.passengers?.some(p => p.userId === user.uid);
  const noSeats    = ride?.availableSeats === 0;
  const isComplete = ride?.status === 'completed';

  return (
    <>
      <Head><title>{ride ? `${ride.source} → ${ride.destination}` : 'Ride'} – ShareWheels</title></Head>

      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/"><span className="navbar-brand">🚗 ShareWheels</span></Link>
          <div className="navbar-links">
            <Link href="/rides"><button className="btn btn-ghost btn-sm">← All Rides</button></Link>
            {user && <Link href="/dashboard"><button className="btn btn-ghost btn-sm">Dashboard</button></Link>}
          </div>
        </div>
      </nav>

      <div className="page container">
        {error && <div className="alert alert-error mb-24">{error}</div>}
        {msg   && <div className="alert alert-success mb-24">{msg}</div>}

        {ride && (
          <div style={{ maxWidth: 660, margin: '0 auto' }}>

            {/* Route header */}
            <div className="anim-fadeUp" style={{ marginBottom: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <span className={`badge badge-${isComplete ? 'muted' : 'success'}`}>
                  {isComplete ? '✓ Completed' : '🟢 Active'}
                </span>
                <span className="badge badge-primary">🚙 {ride.vehicleType}</span>
              </div>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2rem', fontWeight: 800 }}>
                {ride.source} <span style={{ color: 'var(--primary-lt)' }}>→</span> {ride.destination}
              </h1>
            </div>

            {/* Details card */}
            <div className="card anim-fadeUp anim-delay1" style={{ marginBottom: 20 }}>
              <div className="grid-2">
                <div>
                  <div className="text-muted text-sm mb-8">Driver</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%',
                      background: 'var(--gradient)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: '0.9rem',
                    }}>
                      {ride.driverName?.[0]?.toUpperCase()}
                    </div>
                    <span className="fw-600">{ride.driverName}</span>
                  </div>
                </div>
                <div>
                  <div className="text-muted text-sm mb-8">Seats Available</div>
                  <div className="fw-600" style={{ fontSize: '1.3rem' }}>
                    💺 {ride.availableSeats} / {ride.seats}
                  </div>
                </div>
                <div>
                  <div className="text-muted text-sm mb-8">Mileage</div>
                  <div className="fw-600">⛽ {ride.mileage} km/L</div>
                </div>
                <div>
                  <div className="text-muted text-sm mb-8">Fuel Price</div>
                  <div className="fw-600">₹{ride.fuelPrice}/L</div>
                </div>
              </div>
            </div>

            {/* Passengers */}
            <div className="card anim-fadeUp anim-delay2" style={{ marginBottom: 20 }}>
              <div className="card-title mb-16">👥 Passengers ({ride.passengers?.length || 0})</div>
              {ride.passengers?.length === 0
                ? <p className="text-muted text-sm">No passengers yet. Be the first to join!</p>
                : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {ride.passengers.map((p, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: 'linear-gradient(135deg,#06b6d4,#7c3aed)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontWeight: 700, fontSize: '0.8rem',
                        }}>
                          {p.userName?.[0]?.toUpperCase()}
                        </div>
                        <span className="text-sm">{p.userName}</span>
                      </div>
                    ))}
                  </div>
                )
              }
            </div>

            {/* Actions */}
            {!isComplete && (
              <div className="card anim-fadeUp anim-delay3">
                {/* Rider join */}
                {!isDriver && (
                  <>
                    {hasJoined && <p className="text-muted text-sm">✅ You have joined this ride. Wait for the driver to complete the trip.</p>}
                    {!hasJoined && noSeats && <p className="alert alert-error">This ride is full.</p>}
                    {!hasJoined && !noSeats && (
                      <button id="join-ride-btn" className="btn btn-primary btn-full btn-lg" onClick={handleJoin} disabled={joining}>
                        {joining ? 'Joining…' : '🚗 Join This Ride'}
                      </button>
                    )}
                  </>
                )}

                {/* Driver complete ride */}
                {isDriver && (
                  <div>
                    <p className="fw-600 mb-16">✅ Complete the trip to calculate costs</p>
                    <div className="form-group mb-16">
                      <label className="form-label" htmlFor="distance">Actual trip distance (km)</label>
                      <input
                        id="distance"
                        className="form-input"
                        type="number" min="1" placeholder="e.g. 72"
                        value={distance}
                        onChange={e => setDistance(e.target.value)}
                      />
                    </div>
                    <button
                      id="complete-ride-btn"
                      className="btn btn-success btn-full btn-lg"
                      onClick={handleComplete}
                      disabled={completing}
                    >
                      {completing ? 'Completing…' : '🏁 Complete Ride & Calculate Cost'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Completed – view cost summary */}
            {isComplete && (
              <div className="anim-fadeUp">
                <Link href={`/cost-summary/${id}`}>
                  <button className="btn btn-primary btn-full btn-lg">
                    💰 View Cost Summary →
                  </button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

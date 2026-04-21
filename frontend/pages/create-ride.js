import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { useAuth } from './_app';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const vehicleTypes = ['car', 'suv', 'van', 'bike'];

export default function CreateRidePage() {
  const { user, profile } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    source: '', destination: '', seats: 3,
    mileage: 15, fuelPrice: 100, vehicleType: 'car',
  });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user === null)  router.push('/login');
    if (profile && profile.role !== 'driver') router.push('/rides');
  }, [user, profile, router]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        driverId:   user.uid,
        driverName: profile.name,
        seats:      Number(form.seats),
        mileage:    Number(form.mileage),
        fuelPrice:  Number(form.fuelPrice),
      };
      const { data } = await axios.post(`${API}/api/rides`, payload);
      setSuccess('Ride posted successfully!');
      setTimeout(() => router.push(`/ride/${data.id}`), 1200);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user || !profile) {
    return <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}><div className="spinner" /></div>;
  }

  return (
    <>
      <Head><title>Post a Ride – ShareWheels</title></Head>

      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/"><span className="navbar-brand">🚗 ShareWheels</span></Link>
          <div className="navbar-links">
            <Link href="/dashboard"><button className="btn btn-ghost btn-sm">Dashboard</button></Link>
          </div>
        </div>
      </nav>

      <div className="page container">
        <div style={{ maxWidth: 580, margin: '0 auto' }}>
          <div className="anim-fadeUp" style={{ marginBottom: 32 }}>
            <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2rem', fontWeight: 700, marginBottom: 8 }}>
              ➕ Post a Ride
            </h1>
            <p className="text-muted">Share your trip details. Riders will join and split costs after.</p>
          </div>

          {error   && <div className="alert alert-error mb-24">{error}</div>}
          {success && <div className="alert alert-success mb-24">✅ {success}</div>}

          <form onSubmit={handleSubmit} className="card anim-fadeUp anim-delay1">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="source">From (Source)</label>
                  <input id="source" name="source" className="form-input" placeholder="Hyderabad"
                    value={form.source} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="destination">To (Destination)</label>
                  <input id="destination" name="destination" className="form-input" placeholder="Vijayawada"
                    value={form.destination} onChange={handleChange} required />
                </div>
              </div>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="seats">Available Seats</label>
                  <input id="seats" name="seats" type="number" min="1" max="8" className="form-input"
                    value={form.seats} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="vehicleType">Vehicle Type</label>
                  <select id="vehicleType" name="vehicleType" className="form-input"
                    value={form.vehicleType} onChange={handleChange}>
                    {vehicleTypes.map(v => (
                      <option key={v} value={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cost inputs – used by Phase 5 formula */}
              <div className="divider" />
              <p className="text-muted text-sm fw-600">⛽ Cost Calculation Inputs</p>

              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="mileage">Vehicle Mileage (km/L)</label>
                  <input id="mileage" name="mileage" type="number" min="1" className="form-input"
                    placeholder="15" value={form.mileage} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="fuelPrice">Current Fuel Price (₹/L)</label>
                  <input id="fuelPrice" name="fuelPrice" type="number" min="1" className="form-input"
                    placeholder="100" value={form.fuelPrice} onChange={handleChange} required />
                </div>
              </div>

              {/* Formula preview */}
              <div style={{
                background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.2)',
                borderRadius: 'var(--radius)', padding: '14px 16px',
              }}>
                <p className="text-sm" style={{ color: 'var(--primary-lt)', marginBottom: 4, fontWeight: 600 }}>
                  📐 Cost formula that will be applied:
                </p>
                <p className="text-sm text-muted">
                  Fuel Cost = (Distance ÷ {form.mileage || 15}) × ₹{form.fuelPrice || 100}
                </p>
                <p className="text-sm text-muted">Per Person = (Fuel + Toll) ÷ (Riders + 1)</p>
              </div>

              <button id="post-ride-btn" className="btn btn-primary btn-full btn-lg" type="submit" disabled={loading}>
                {loading ? 'Posting ride…' : '🚗 Post Ride'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

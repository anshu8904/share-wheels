import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { useAuth } from '../_app';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export default function CostSummaryPage() {
  const { user } = useAuth();
  const router   = useRouter();
  const { id }   = router.query;

  const [ride, setRide]     = useState(null);
  const [cost, setCost]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState('');

  useEffect(() => {
    if (id) loadData();
  }, [id]);

  const loadData = async () => {
    try {
      // Fetch ride
      const { data: rideData } = await axios.get(`${API}/api/rides/${id}`);
      setRide(rideData);

      // Phase 5 – Call cost API
      const { data: costData } = await axios.post(`${API}/api/cost`, {
        distance:    rideData.distance || 72,
        mileage:     rideData.mileage  || 15,
        fuelPrice:   rideData.fuelPrice || 100,
        source:      rideData.source,
        destination: rideData.destination,
        passengers:  rideData.passengers?.length || 0,
      });
      setCost(costData);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to calculate cost.');
    } finally {
      setLoading(false);
    }
  };

  // Phase 6 – Generate UPI deep-link
  const buildUpiLink = (driverUpi, amount, driverName) =>
    `upi://pay?pa=${encodeURIComponent(driverUpi)}&pn=${encodeURIComponent(driverName)}&am=${amount}&cu=INR`;

  if (loading) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div className="spinner" />
    </div>
  );

  const perPerson  = cost?.perPerson  || 0;
  const driverName = ride?.driverName || 'Driver';
  // Placeholder UPI ID – driver would have registered theirs
  const driverUpi  = `${driverName.toLowerCase().replace(/\s/g,'')}@upi`;
  const upiLink    = buildUpiLink(driverUpi, perPerson.toFixed(2), driverName);

  return (
    <>
      <Head><title>Cost Summary – ShareWheels</title></Head>

      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/"><span className="navbar-brand">🚗 ShareWheels</span></Link>
          <div className="navbar-links">
            <Link href={`/ride/${id}`}><button className="btn btn-ghost btn-sm">← Ride</button></Link>
            {user && <Link href="/dashboard"><button className="btn btn-ghost btn-sm">Dashboard</button></Link>}
          </div>
        </div>
      </nav>

      <div className="page container">
        {error && <div className="alert alert-error mb-24">{error}</div>}

        {cost && ride && (
          <div style={{ maxWidth: 580, margin: '0 auto' }}>

            {/* Header */}
            <div className="anim-fadeUp" style={{ marginBottom: 32, textAlign: 'center' }}>
              <div style={{ fontSize: '3.5rem', marginBottom: 12 }}>💰</div>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '2rem', fontWeight: 800, marginBottom: 8 }}>
                Cost Summary
              </h1>
              <p className="text-muted">
                {ride.source} → {ride.destination}
              </p>
            </div>

            {/* Big per-person amount */}
            <div
              className="anim-fadeUp anim-delay1"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))',
                border: '1px solid rgba(124,58,237,0.35)',
                borderRadius: 20, padding: '32px',
                textAlign: 'center', marginBottom: 20,
              }}
            >
              <div className="text-muted text-sm mb-8">Each person pays</div>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: '3.5rem', fontWeight: 800 }}>
                <span className="text-gradient">₹{perPerson.toFixed(0)}</span>
              </div>
              <div className="text-muted text-sm mt-8">
                {ride.passengers?.length + 1} people total (driver + {ride.passengers?.length} riders)
              </div>
            </div>

            {/* Phase 7 – Final output breakdown */}
            <div className="card anim-fadeUp anim-delay2" style={{ marginBottom: 20 }}>
              <div className="card-title mb-16">📊 Cost Breakdown</div>
              <table className="cost-table">
                <tbody>
                  <tr>
                    <td className="text-muted">📏 Distance</td>
                    <td>{cost.distance} km</td>
                  </tr>
                  <tr>
                    <td className="text-muted">⛽ Fuel Used</td>
                    <td>{cost.fuelUsed} L</td>
                  </tr>
                  <tr>
                    <td className="text-muted">⛽ Fuel Cost</td>
                    <td>₹{cost.fuelCost.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">
                      🛣️ Toll Charges
                      {cost.routeHasToll
                        ? <span className="badge badge-warning" style={{ marginLeft: 8 }}>Auto-detected</span>
                        : <span className="badge badge-muted" style={{ marginLeft: 8 }}>No toll</span>
                      }
                    </td>
                    <td>₹{cost.toll}</td>
                  </tr>
                  <tr className="cost-total">
                    <td>💰 Total Cost</td>
                    <td style={{ color: 'var(--primary-lt)' }}>₹{cost.totalCost.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">👥 Passengers</td>
                    <td>{cost.passengers}</td>
                  </tr>
                  <tr className="cost-total">
                    <td>🧾 Per Person</td>
                    <td style={{ color: 'var(--success)', fontSize: '1.4rem' }}>
                      ₹{perPerson.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Phase 6 – UPI Payment */}
            <div className="card anim-fadeUp anim-delay3" style={{ marginBottom: 20 }}>
              <div className="card-title mb-8">📱 Pay via UPI</div>
              <p className="text-muted text-sm mb-16">
                Pay <strong style={{ color: 'var(--text)' }}>₹{perPerson.toFixed(2)}</strong> to{' '}
                <strong style={{ color: 'var(--text)' }}>{driverName}</strong>
              </p>

              {/* UPI ID display */}
              <div
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px dashed var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '12px 16px',
                  fontFamily: 'monospace',
                  fontSize: '0.95rem',
                  color: 'var(--primary-lt)',
                  marginBottom: 16,
                  wordBreak: 'break-all',
                }}
              >
                {driverUpi}
              </div>

              <a href={upiLink} id="upi-pay-btn">
                <div className="upi-btn">
                  <span style={{ fontSize: '1.3rem' }}>₹</span>
                  Pay ₹{perPerson.toFixed(2)} via UPI App
                </div>
              </a>
              <p className="text-muted text-sm mt-8" style={{ textAlign: 'center' }}>
                Opens your default UPI app (GPay, PhonePe, Paytm, etc.)
              </p>
            </div>

            {/* Formula reminder */}
            <div
              className="anim-fadeUp"
              style={{
                background: 'rgba(124,58,237,0.07)',
                border: '1px solid rgba(124,58,237,0.18)',
                borderRadius: 'var(--radius)',
                padding: '16px 18px',
                marginBottom: 24,
              }}
            >
              <p className="text-sm fw-600" style={{ color: 'var(--primary-lt)', marginBottom: 6 }}>
                📐 How this was calculated
              </p>
              <p className="text-sm text-muted">
                Fuel = ({cost.distance} km ÷ {ride.mileage} km/L) × ₹{ride.fuelPrice}/L = ₹{cost.fuelCost.toFixed(2)}
              </p>
              <p className="text-sm text-muted">
                Total = ₹{cost.fuelCost.toFixed(2)} + ₹{cost.toll} (toll) = ₹{cost.totalCost.toFixed(2)}
              </p>
              <p className="text-sm text-muted">
                Per Person = ₹{cost.totalCost.toFixed(2)} ÷ {cost.passengers + 1} = ₹{perPerson.toFixed(2)}
              </p>
            </div>

            <Link href="/rides">
              <button className="btn btn-secondary btn-full">← Browse More Rides</button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

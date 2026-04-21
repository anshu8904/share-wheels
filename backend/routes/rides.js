// Phase 3 & 4 – Rides CRUD + Join Ride
const express = require('express');
const router  = express.Router();
const { db, admin } = require('../firebase-admin');

// GET all active rides
router.get('/', async (_req, res) => {
  try {
    const snap = await db.collection('rides')
      .where('status', '==', 'active')
      .orderBy('createdAt', 'desc')
      .get();
    const rides = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single ride
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('rides').doc(req.params.id).get();
    if (!doc.exists) return res.status(404).json({ error: 'Ride not found' });
    res.json({ id: doc.id, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create a ride (driver)
// Phase 3 – Firestore rides schema
router.post('/', async (req, res) => {
  try {
    const { driverId, driverName, source, destination, seats, mileage, fuelPrice, vehicleType } = req.body;
    const ride = {
      driverId,
      driverName,
      source,
      destination,
      seats: Number(seats),
      availableSeats: Number(seats),
      passengers: [],          // Phase 3 – passengers array
      status: 'active',
      mileage: Number(mileage) || 15,
      fuelPrice: Number(fuelPrice) || 100,
      vehicleType: vehicleType || 'car',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };
    const ref = await db.collection('rides').add(ride);
    res.status(201).json({ id: ref.id, ...ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH – join a ride (rider)   Phase 4
router.patch('/:id/join', async (req, res) => {
  try {
    const { userId, userName } = req.body;
    const rideRef = db.collection('rides').doc(req.params.id);

    await db.runTransaction(async (t) => {
      const rideDoc = await t.get(rideRef);
      if (!rideDoc.exists) throw new Error('Ride not found');
      const ride = rideDoc.data();
      if (ride.availableSeats <= 0) throw new Error('No seats available');
      if (ride.passengers.some(p => p.userId === userId)) throw new Error('Already joined this ride');
      t.update(rideRef, {
        passengers: admin.firestore.FieldValue.arrayUnion({ userId, userName }),
        availableSeats: ride.availableSeats - 1,
      });
    });

    const updated = await rideRef.get();
    res.json({ id: updated.id, ...updated.data() });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH – complete a ride (driver)
router.patch('/:id/complete', async (req, res) => {
  try {
    const { distance } = req.body;
    await db.collection('rides').doc(req.params.id).update({
      status: 'completed',
      distance: Number(distance),
      completedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

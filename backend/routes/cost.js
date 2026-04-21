// Phase 5 – Cost Calculation API
// Formula: Fuel Cost = (Distance / Mileage) × Fuel Price
// Total = Fuel Cost + Toll
// Per Person = Total / (passengers + 1)

const express = require('express');
const router  = express.Router();

// Phase 5, Option 2 – Static toll mapping (Indian highways)
const tollDatabase = {
  'Hyderabad-Vijayawada': 165,
  'Vijayawada-Hyderabad': 165,
  'Hyderabad-Bangalore':  280,
  'Bangalore-Hyderabad':  280,
  'Hyderabad-Chennai':    340,
  'Chennai-Hyderabad':    340,
  'Hyderabad-Mumbai':     520,
  'Mumbai-Hyderabad':     520,
  'Bangalore-Chennai':    210,
  'Chennai-Bangalore':    210,
  'Delhi-Agra':           245,
  'Agra-Delhi':           245,
  'Delhi-Jaipur':         190,
  'Jaipur-Delhi':         190,
  'Mumbai-Pune':          130,
  'Pune-Mumbai':          130,
  'Hyderabad-Nagpur':     310,
  'Nagpur-Hyderabad':     310,
};

// POST /api/cost
router.post('/', (req, res) => {
  const { distance, mileage, fuelPrice, source, destination, passengers } = req.body;

  if (!distance || !mileage || !fuelPrice || passengers === undefined) {
    return res.status(400).json({ error: 'Missing required fields: distance, mileage, fuelPrice, passengers' });
  }

  const dist = Number(distance);
  const mil  = Number(mileage);
  const fp   = Number(fuelPrice);
  const pax  = Number(passengers);

  // Fuel cost calculation (Phase 5)
  const fuelUsed = dist / mil;
  const fuelCost = fuelUsed * fp;

  // Toll lookup (Phase 5 – fix: auto detect toll)
  const routeKey   = `${source}-${destination}`;
  const reverseKey = `${destination}-${source}`;
  const toll = tollDatabase[routeKey] || tollDatabase[reverseKey] || 0;
  const routeHasToll = toll > 0;   // Phase 5 common-issue fix

  // Total & per-person split (Phase 7 output)
  const totalCost = fuelCost + toll;
  const perPerson = pax > 0 ? totalCost / (pax + 1) : totalCost;

  res.json({
    distance:   dist,
    fuelUsed:   parseFloat(fuelUsed.toFixed(2)),
    fuelCost:   parseFloat(fuelCost.toFixed(2)),
    toll,
    routeHasToll,
    totalCost:  parseFloat(totalCost.toFixed(2)),
    passengers: pax,
    perPerson:  parseFloat(perPerson.toFixed(2)),
  });
});

module.exports = router;

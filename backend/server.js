const express = require('express');
const cors = require('cors');
require('dotenv').config();

const ridesRouter = require('./routes/rides');
const costRouter  = require('./routes/cost');

const app = express();

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Routes
app.use('/api/rides', ridesRouter);
app.use('/api/cost',  costRouter);

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Carpool backend running 🚗' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Backend running on http://localhost:${PORT}`)
);

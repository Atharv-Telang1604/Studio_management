const express = require('express');
const cors = require('cors');
require('dotenv').config();

const instrumentRoutes = require('./routes/instrumentRoutes');
const logRoutes = require('./routes/logRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin Resource Sharing (CORS) for Frontend
app.use(cors());

// Enable JSON Body Parsing middleware
app.use(express.json());

// API Route Mount Points
app.use('/api/instruments', instrumentRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/users', userRoutes);

// Root Health Check Route
app.get('/', (req, res) => {
  res.json({
    message: '🎬 Studio Instrument Management Backend API is running live!',
    status: 'Healthy',
    endpoints: {
      instruments: '/api/instruments',
      checkout_logs: '/api/logs',
      admin_stats: '/api/logs/admin/stats',
      staff_users: '/api/users'
    }
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('💥 Unhandled Backend Error:', err);
  res.status(500).json({ success: false, message: 'Internal Server Error', error: err.message });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Studio Backend Server running on http://localhost:${PORT}`);
  console.log(`📊 Connected to DB Engine with pre-seeded Google Sheet Inventory`);
  console.log(`=======================================================`);
});

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const connectDB = require('./config/db');
const seedDB = require('./seed');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');
const designRoutes = require('./routes/designRoutes');
const contactRoutes = require('./routes/contactRoutes');
const statsRoutes = require('./routes/statsRoutes');
const teamRoutes = require('./routes/teamRoutes');

const app = express();

// Security Middleware
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:5173',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(null, true); // Allow all in dev mode for ease of use
      }
    },
    credentials: true,
  })
);

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Ensure optional MongoDB connection only when a remote MONGO_URI is configured
app.use(async (req, res, next) => {
  const remoteMongo = process.env.MONGO_URI && !process.env.MONGO_URI.includes('127.0.0.1');
  if (remoteMongo) {
    try {
      await connectDB();
    } catch (e) {
      console.warn('[DB Middleware Warning]:', e.message);
    }
  }
  next();
});

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Mount API routes (support both /api/* and root paths)
app.use('/api/auth', authRoutes);
app.use('/auth', authRoutes);

app.use('/api/designs', designRoutes);
app.use('/designs', designRoutes);

app.use('/api/contact', contactRoutes);
app.use('/contact', contactRoutes);

app.use('/api/stats', statsRoutes);
app.use('/stats', statsRoutes);

app.use('/api/team', teamRoutes);
app.use('/team', teamRoutes);

// Health check / API Index
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'WH Designs Backend API',
    tagline: 'WORK HITS DIFFERENT',
    status: 'ONLINE',
    version: '1.1.0',
    endpoints: {
      auth: '/api/auth',
      designs: '/api/designs',
      contact: '/api/contact',
      stats: '/api/stats',
      team: '/api/team',
      uploads: '/uploads',
    },
  });
});

// Centralized error handler
app.use(errorHandler);

// Connect to Database and start server once ready
let isConnected = false;
const startServer = async () => {
  try {
    if (!isConnected) {
      await connectDB();
      await seedDB(true);
      isConnected = true;
    }

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`====================================================`);
      console.log(`  WH DESIGNS - WORK HITS DIFFERENT`);
      console.log(`  Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
      console.log(`  API Ready: http://localhost:${PORT}`);
      console.log(`====================================================`);
    });
  } catch (err) {
    console.error(`[Server Start Error]: ${err.message}`);
    process.exit(1);
  }
};

// Export app for serverless / Vercel service wrappers
module.exports = app;

// Start server only when executed directly (never on Vercel/Netlify serverless imports)
if (require.main === module) {
  startServer();
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error(`[Fatal Server Error]: ${err.message}`);
});

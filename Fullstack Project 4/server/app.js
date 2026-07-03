const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Import middlewares
const errorHandler = require('./middleware/error.middleware');

// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const itemRoutes = require('./routes/item.routes');

const app = express();

// 1. Security Headers
app.use(helmet());

// 2. Enable CORS with default settings (allow all origins or configure spec)
app.use(cors());

// 3. Body Parser
app.use(express.json());

// 4. Logger for request details
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// 5. Rate Limiter (Prevent brute-force and DDoS)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per 15-minute window
  message: {
    success: false,
    error: 'Too many requests from this IP, please try again in 15 minutes',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

// 6. API Route Mounting
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/items', itemRoutes);

// Test endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, status: 'OK', timestamp: new Date() });
});

// 7. Route 404 Fallback
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: 'API route not found',
  });
});

// 8. Global Error Handler
app.use(errorHandler);

module.exports = app;

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './utils/db.js';
import { requestLogger } from './middleware/loggerMiddleware.js';
import { apiLimiter } from './middleware/rateLimitMiddleware.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import userRoutes from './routes/userRoutes.js';

// Load Env variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database (auto-fallback if not running)
connectDB();

// Global Middlewares
app.use(cors({
  origin: '*', // For demo workspace simplicity; restrict in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(requestLogger);

// Rate Limiting applied to API endpoints
app.use('/api', apiLimiter);

// Base Endpoint / API Documentation Info
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'Task Manager API Backend',
    version: '1.0.0',
    status: 'Running',
    database: process.env.MONGODB_URI ? 'MongoDB / Mongoose Connection Attempted' : 'Mock In-Memory DB Mode Activated',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      tasks: {
        list: 'GET /api/tasks (Params: search, status, priority, sort, page, limit)',
        stats: 'GET /api/tasks/stats',
        get: 'GET /api/tasks/:id',
        create: 'POST /api/tasks',
        update: 'PUT /api/tasks/:id',
        delete: 'DELETE /api/tasks/:id'
      },
      users: {
        profile: 'GET /api/users/profile',
        update: 'PUT /api/users/profile',
        activity: 'GET /api/users/activity'
      }
    }
  });
});

// Bind API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Handle 404
app.use(notFound);

// Custom Global Error Handler
app.use(errorHandler);

// Start listening
app.listen(PORT, () => {
  console.log(`\x1b[36m[Server] Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}\x1b[0m`);
});

# TaskFlow - Premium Full Stack Task Management System

TaskFlow is a modern, production-ready Full Stack web application designed to demonstrate robust RESTful API Development, secure user authentication, database integration, server-side validation, and a premium client interface.

## 🚀 Key Features

### 💻 Frontend (Client)
- **Glassmorphic UI**: High-fidelity modern interface utilizing subtle blurs, card lifts, border gradients, and custom scrollbars.
- **Micro-Interactions**: Custom coordinate-based ripple effects on clicks, hover scales, and springy floating action buttons.
- **Dynamic Dashboard**: Personalized time-of-day greetings, interactive statistics counters, progress analytics, and security activity feeds.
- **Full CRUD Management**: Search, sort, filter by status or priority, and edit/create tasks inside glassmorphic modals with paginated grids.
- **Validation Feedbacks**: Inputs containing CSS peer-placeholder floating labels and form shake animations when verification fails.
- **State Management**: Persists theme settings (Dark/Light themes) in localStorage and handles authentication contexts with Axios interceptors.

### ⚙️ Backend (Server)
- **MVC Architecture**: Segregated controllers, routes, models, and middleware.
- **Zero-Config Database Fallback**: Server connects to MongoDB via `MONGODB_URI`. If MongoDB is not running or no URI is provided, it **automatically falls back to an in-memory/local mock store** so reviewers can test all routes instantly.
- **JWT Authentication**: Secure registration and logins using password salting (bcrypt) and Token verification.
- **Security Middlewares**: Express rate limiting, standardized JSON error capture, custom console logging, and input sanitization.
- **Security Logs**: Audit tracking logs created/updated/deleted tasks, logins, and registrations alongside client IPs.

---

## 📁 Repository Structure

```bash
project/
├── client/                 # Frontend React SPA
│   ├── public/             # Static icons & favicon
│   ├── src/
│   │   ├── components/     # Reusable elements (FAB, GlassCard, RippleButton, Skeletons, Toasts)
│   │   ├── context/        # React context wrappers (Auth, Theme)
│   │   ├── pages/          # Login, Register, Dashboard, Tasks, Profile, Errors
│   │   ├── utils/          # Axios configurations (api.js)
│   │   ├── App.jsx         # App router maps & layout frames
│   │   ├── index.css       # Tailwind CSS v4 & custom variables
│   │   └── main.jsx        # React DOM render script
│   ├── index.html          # Shell HTML with SEO metadata
│   ├── package.json        # Client dependencies
│   └── vite.config.js      # Vite build & proxy settings
└── server/                 # Backend REST API
    ├── controllers/        # Route handler callbacks
    ├── middleware/         # Security, Loggers, Rate limiters, Error catchers
    ├── models/             # Mongoose/Fallback structures (User, Task, ActivityLog)
    ├── routes/             # Route mapping paths
    ├── utils/              # DB connections, Mongoose mock layers, seeding scripts
    ├── .env                # Server configuration secrets
    ├── package.json        # Server dependencies
    └── server.js           # Server application startup
```

---

## 🛠️ Installation & Setup

Follow these steps to spin up the local development workspace:

### 1. Prerequisite Checks
Make sure you have [Node.js](https://nodejs.org/) installed (v16.0 or higher recommended).

### 2. Configure environment settings
The server includes a pre-configured `.env` template in `server/.env`.
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/taskmanager
JWT_SECRET=super_secret_jwt_key_123456789_dont_share
NODE_ENV=development
```
*Note: If you do not have MongoDB running locally, the server will output a warning and launch in in-memory database mock mode. You do not need to change anything.*

### 3. Launch the Backend Server
From the root workspace directory:
```bash
cd server
npm install
npm run dev
```
The server will start listening at `http://localhost:5000`.

### 4. Launch the Frontend Dev Client
Open a new terminal session, and from the root workspace directory:
```bash
cd client
npm install
npm run dev
```
The dev server will launch at `http://localhost:3000`. The client includes a proxy mapping so all `/api` requests are rerouted to the backend port.

---

## 📡 REST API Documentation

All routes expect `Content-Type: application/json` payloads. Secure endpoints require a `Authorization: Bearer <JWT_TOKEN>` header.

### 🔐 Authentication Routes
* `POST /api/auth/register` - Create user. Request body: `{ name, email, password }`
* `POST /api/auth/login` - Sign in user. Request body: `{ email, password }`

### 📋 Task Operations
* `GET /api/tasks` - List user tasks. Query params: `search`, `status`, `priority`, `sort`, `page`, `limit`
* `GET /api/tasks/stats` - Retrieve aggregated counts for dashboard analytics cards
* `GET /api/tasks/:id` - Fetch details of a single task
* `POST /api/tasks` - Create a task. Request body: `{ title, description, status, priority, dueDate }`
* `PUT /api/tasks/:id` - Edit a task's parameters
* `DELETE /api/tasks/:id` - Destroy a task

### 👤 User Profiles & Audits
* `GET /api/users/profile` - Fetch current user profile details
* `PUT /api/users/profile` - Edit profile parameters (name, avatar seed, theme, old/new password resets)
* `GET /api/users/activity` - Fetch the current user's security activity logs history

# Aura Tasks ⚡ (Full-Stack Project Management SaaS)

A production-ready Full Stack SaaS application built with **React (Vite)** on the frontend and **Node.js (Express) + MongoDB** on the backend. This project features premium glassmorphic UI designs (inspired by Linear, Stripe, and Vercel), JWT authentication, role-based access gates, text indexing search, filter sorting query processors, and Framer Motion micro-interactions.

---

## 🚀 Key Features

*   **Secure Auth Lifecycle:** Hashed passwords via `bcryptjs`, state persistence with `localStorage`, and custom Axios client token injectors/interceptors.
*   **Backlog CRUD Hub:** Add, update, fetch, and delete tasks inside sleek glass containers and animated models.
*   **Complex Filtering, Searching, & Sorting:**
    *   *Search:* Server-side compound text search index queries matching titles or descriptions.
    *   *Filtering:* Direct status select filters (`todo`, `in-progress`, `completed`), priorities (`low`, `medium`, `high`), or categories (`feature`, `bug`, `marketing`, `design`, `other`).
    *   *Sorting:* Dynamic queries sorting by oldest/newest timestamps and titles (alphabetical).
    *   *Pagination:* Skip indices yielding pages of 6 items to keep payload weights optimized.
*   **Interactive Counter Widgets:** Dashboard numbers reflecting task progress percentages, rendering with smooth spring counting animations.
*   **Role-Based Gateways:** Basic users can only access their own items. Admins can view, edit, or delete any task in the database and view user logs.
*   **Dark & Light Modes:** Class-based tailwind configuration with state saved locally in the browser.
*   **UX Animations:** Page transition hooks, hero float motions, cards hover glow offsets, loading skeleton placeholders, and error toasts.

---

## 🛠️ Technology Stack

### Frontend (Client)
*   **Core:** React.js (Vite template)
*   **Router:** React Router DOM (v6)
*   **Styling:** Tailwind CSS (v3.4) + PostCSS + Autoprefixer
*   **Animation:** Framer Motion (v11)
*   **Forms:** React Hook Form
*   **Alerts:** React Hot Toast
*   **Icons:** React Icons (Feather Icons)
*   **HTTP Client:** Axios (custom interceptor instance)

### Backend (Server)
*   **Platform:** Node.js + Express.js framework
*   **Database:** MongoDB Atlas (Mongoose ODM layer)
*   **Security:** Helmet (headers), CORS (policies), Express Rate Limit (DDoS guard)
*   **Logging:** Morgan middleware (development modes)

---

## 📁 Directory Structure

```
project/
│
├── client/
│   ├── src/
│   │   ├── components/      # Button, Input, Modal, GlassCard, Badge, StatsCard, SkeletonLoader
│   │   ├── context/         # AuthContext, ThemeContext
│   │   ├── layouts/         # AuthLayout (Auth views), DashboardLayout (Sidebar views)
│   │   ├── pages/           # LandingPage, Login, Register, Dashboard, Profile, Settings, About, Contact, 404, Unauthorized
│   │   ├── services/        # api.js (Axios base configuration)
│   │   ├── index.css        # Tailwind imports & custom animations
│   │   ├── main.jsx         # App root mounts
│   │   └── App.jsx          # Route paths mapping
│   ├── index.html           # Fonts loading and page header title
│   ├── tailwind.config.js   # Custom slates and glass box shadows
│   └── package.json
│
├── server/
│   ├── config/              # db.js (Mongoose configuration with retry hooks)
│   ├── controllers/         # controllers logic (auth.controller, user.controller, item.controller)
│   ├── middleware/          # protect (JWT verify), authorize (role check), error.middleware
│   ├── models/              # Mongoose Schemas (user.model, item.model)
│   ├── routes/              # Express Router mapping (auth.routes, user.routes, item.routes)
│   ├── utils/               # seeder.js (autoboot database initializer)
│   ├── app.js               # Express application settings
│   ├── server.js            # Server launch node point
│   └── .env                 # Environment secrets
│
└── README.md
```

---

## ⚙️ Environment Variables Setup

Create a `.env` file inside the `server/` directory and populate it:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/auratasks
JWT_SECRET=aura_tasks_jwt_secret_key_production_ready_123
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

---

## 🔌 API Endpoints Summary

### Authentication Routes (`/api/auth`)
*   `POST /register` - Registers a new user. Default avatar chosen randomly if blank.
*   `POST /login` - Sign in user and returns JWT token.
*   `GET /me` - Returns logged in profile. (Protected)

### User Administration Routes (`/api/users`)
*   `GET /` - Returns list of all registered users. (Protected, Admin Only)
*   `GET /:id` - Fetch details of a single user. (Protected)
*   `PUT /:id` - Edit user name, avatar preference, or update password. (Protected, Self/Admin Only)

### Items / Tasks CRUD Routes (`/api/items`)
*   `POST /` - Register a new task. (Protected)
*   `GET /` - List tasks under authorization scope. Supports:
    *   `search` (string)
    *   `status` (todo/in-progress/completed)
    *   `priority` (low/medium/high)
    *   `category` (feature/bug/marketing/design/other)
    *   `sort` (-createdAt, title)
    *   `page` (number)
*   `GET /:id` - Get details of a single task. (Protected)
*   `PUT /:id` - Modify task variables. (Protected, Owner/Admin Only)
*   `DELETE /:id` - Delete task record. (Protected, Owner/Admin Only)

---

## ⚡ Setup & Installation

### 1. Prerequisite
Ensure **Node.js (v18+)** and **MongoDB** (Local Community Edition or Atlas) are running.

### 2. Backend Setup
```bash
# Navigate to server
cd server

# Install node dependencies
npm install

# Start server in dev mode (uses nodemon)
npm run dev
```

### 3. Frontend Setup
```bash
# Open a new terminal and navigate to client
cd client

# Install packages
npm install

# Start development client (Vite server)
npm run dev
```

Open your browser and navigate to: `http://localhost:5173`

---

## 🧪 Demo Credentials (Database Auto-Seed)
When you start the backend server for the first time, if no users exist in your MongoDB, the system will **automatically seed** the database with two default accounts and some task items:

1.  **Administrator Profile**
    *   **Email:** `admin@auratasks.io`
    *   **Password:** `admin123`
2.  **Regular User Profile**
    *   **Email:** `user@auratasks.io`
    *   **Password:** `user123`

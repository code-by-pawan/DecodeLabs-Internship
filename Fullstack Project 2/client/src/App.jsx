import React from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate, 
  Outlet 
} from 'react-router-dom';

// Providers
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ToastProvider } from './components/Toast.jsx';

// Pages
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Tasks from './pages/Tasks.jsx';
import Profile from './pages/Profile.jsx';
import { NotFound, Unauthorized, ServerError } from './pages/Errors.jsx';

// Layout Components
import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';
import { SkeletonDashboard } from './components/SkeletonLoader.jsx';

// Protected Route Wrapper
const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-10">
        <div className="w-full max-w-6xl">
          <SkeletonDashboard />
        </div>
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

// Public Only Route Wrapper (e.g. login/register)
const PublicRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-600/35 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return !isAuthenticated ? <Outlet /> : <Navigate to="/dashboard" replace />;
};

// Shared App Dashboard Layout
const AppLayout = () => {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] bg-gradient-mesh text-[var(--text-primary)] transition-colors duration-300">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Area */}
      <div className="lg:pl-64 min-h-screen flex flex-col pt-16 lg:pt-0">
        <div className="flex-grow p-5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {/* Header */}
          <Navbar />

          {/* Sub Pages */}
          <main className="pb-16 lg:pb-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
            <Routes>
              
              {/* Public Routes */}
              <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                {/* Fallback root to Login if not authenticated */}
                <Route path="/" element={<Navigate to="/login" replace />} />
              </Route>

              {/* Protected Workspace Routes */}
              <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/profile" element={<Profile />} />
                </Route>
              </Route>

              {/* Error Boundaries */}
              <Route path="/401" element={<Unauthorized />} />
              <Route path="/500" element={<ServerError />} />
              <Route path="/404" element={<NotFound />} />
              
              {/* General Fallback */}
              <Route path="*" element={<NotFound />} />

            </Routes>
          </Router>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
export { App };

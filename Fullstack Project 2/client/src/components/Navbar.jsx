import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Calendar, Bell } from 'lucide-react';

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Get Page Title from route path
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return 'Dashboard';
      case '/tasks':
        return 'Task Manager';
      case '/profile':
        return 'Account Settings';
      default:
        return 'TaskFlow';
    }
  };

  // Get current date string formatted nicely
  const getFormattedDate = () => {
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <header className="hidden lg:flex justify-between items-center w-full mb-8 pt-2">
      <div>
        <h2 className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight">
          {getPageTitle()}
        </h2>
        <p className="text-sm text-[var(--text-secondary)] mt-0.5">
          Welcome back, <span className="font-semibold text-indigo-500">{user?.name}</span>!
        </p>
      </div>

      <div className="flex items-center gap-6">
        {/* Date Display */}
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-zinc-200/5 rounded-xl text-xs font-semibold text-[var(--text-secondary)]">
          <Calendar className="w-4 h-4 text-indigo-500" />
          <span>{getFormattedDate()}</span>
        </div>

        {/* Notifications Icon (Mock) */}
        <button 
          className="relative p-2.5 bg-white/5 border border-zinc-200/5 rounded-xl hover:bg-white/10 text-[var(--text-primary)] transition-all cursor-pointer"
          title="No unread notifications"
        >
          <Bell className="w-4.5 h-4.5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-indigo-500 rounded-full" />
        </button>

        {/* Small Profile Summary */}
        <div className="flex items-center gap-3">
          <img
            src={user?.avatar || 'https://api.dicebear.com/7.x/initials/svg?seed=U'}
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover border border-zinc-200/10"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
export { Navbar };

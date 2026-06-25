import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { 
  LayoutDashboard, 
  CheckSquare, 
  User, 
  LogOut, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Layers
} from 'lucide-react';
import RippleButton from './RippleButton.jsx';

const Sidebar = () => {
  const { user, logoutUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare },
    { name: 'Profile', path: '/profile', icon: User }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full p-6 text-[var(--text-primary)]">
      {/* Brand Header */}
      <div className="flex items-center gap-3 mb-10">
        <div className="p-2.5 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
          <Layers className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            TaskFlow
          </h1>
          <span className="text-[10px] text-[var(--text-secondary)] font-semibold tracking-wider uppercase">
            SaaS Dashboard
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-grow space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 translate-x-1'
                    : 'text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]'
                }`
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Controls */}
      <div className="mt-auto space-y-4 pt-6 border-t border-zinc-200/5">
        {/* User Card */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-zinc-200/5">
          <img
            src={user?.avatar || 'https://api.dicebear.com/7.x/initials/svg?seed=U'}
            alt={user?.name}
            className="w-10 h-10 rounded-full object-cover border border-zinc-200/10"
          />
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold truncate">{user?.name}</h4>
            <p className="text-xs text-[var(--text-secondary)] truncate">{user?.email}</p>
          </div>
        </div>

        {/* Theme Toggle Button */}
        <RippleButton
          onClick={toggleTheme}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-white/5 hover:bg-white/10 rounded-xl"
        >
          <span className="flex items-center gap-3.5">
            {theme === 'dark' ? (
              <>
                <Sun className="w-5 h-5 text-amber-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-5 h-5 text-indigo-500" />
                <span>Dark Mode</span>
              </>
            )}
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider opacity-75">
            {theme}
          </span>
        </RippleButton>

        {/* Logout Button */}
        <RippleButton
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-rose-500 bg-rose-500/10 hover:bg-rose-500 hover:text-white rounded-xl border border-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </RippleButton>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header Bar */}
      <div className="lg:hidden flex items-center justify-between px-6 py-4 glass-panel border-b border-zinc-200/5 fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center gap-2">
          <Layers className="w-6 h-6 text-indigo-500" />
          <span className="font-extrabold text-md bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            TaskFlow
          </span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 rounded-lg bg-white/5 border border-zinc-200/10 text-[var(--text-primary)]"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer Sidebar */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Drawer Backdrop */}
        <div 
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        />
        
        {/* Drawer Panel */}
        <div
          className={`absolute top-0 bottom-0 left-0 w-72 glass-panel border-r border-zinc-200/5 shadow-2xl transition-transform duration-300 transform ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Close button inside drawer */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/5 text-[var(--text-secondary)]"
          >
            <X className="w-5 h-5" />
          </button>
          {sidebarContent}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed top-0 bottom-0 left-0 w-64 glass-panel border-r border-zinc-200/5">
        {sidebarContent}
      </aside>
    </>
  );
};

export default Sidebar;

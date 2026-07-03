import React, { useState } from 'react';
import { Outlet, Navigate, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid,
  FiUser,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiBell,
  FiChevronDown,
  FiInbox,
  FiInfo,
  FiMail,
  FiShield,
} from 'react-icons/fi';

const DashboardLayout = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Mock Notifications for design realism
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Welcome to Aura Tasks!', message: 'Start tracking your projects seamlessly today.', read: false, time: 'Just now' },
    { id: 2, title: 'Feature Update', message: 'We added category sorting and custom search metrics.', read: true, time: '2 hours ago' },
  ]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Avatar lookup helper
  const getAvatarGradient = (avatarId) => {
    const gradients = {
      'avatar-1': 'from-pink-500 to-rose-500',
      'avatar-2': 'from-purple-500 to-indigo-500',
      'avatar-3': 'from-blue-500 to-sky-500',
      'avatar-4': 'from-teal-500 to-emerald-500',
      'avatar-5': 'from-amber-500 to-orange-500',
      'avatar-6': 'from-fuchsia-500 to-purple-500',
      'avatar-7': 'from-violet-500 to-purple-500',
      'avatar-8': 'from-cyan-500 to-blue-500',
    };
    return gradients[avatarId] || 'from-primary-500 to-indigo-500';
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: FiGrid },
    { name: 'Profile', path: '/profile', icon: FiUser },
    { name: 'Settings', path: '/settings', icon: FiSettings },
    { name: 'About', path: '/about', icon: FiInfo },
    { name: 'Contact', path: '/contact', icon: FiMail },
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[30%] h-[30%] rounded-full bg-primary-500/5 blur-[100px] pointer-events-none"></div>

      {/* SIDEBAR FOR DESKTOP */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/60 backdrop-blur-md sticky top-0 h-screen z-20">
        {/* Logo */}
        <div className="p-6 border-b border-slate-200/60 dark:border-slate-800/60">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-slate-950 dark:text-white">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white shadow-md">
              <FiInbox className="w-5 h-5" />
            </div>
            <span className="font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-800 dark:from-white dark:to-slate-200">Aura</span>
            <span className="font-light text-slate-500 dark:text-slate-400">Tasks</span>
          </Link>
        </div>

        {/* User Card */}
        <div className="p-4 mx-4 my-6 rounded-2xl bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/40 dark:border-slate-800/40 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold bg-gradient-to-tr ${getAvatarGradient(user.avatar)} shadow-sm`}>
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{user.name}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-1">
              {user.role === 'admin' && <FiShield className="w-3 h-3 text-primary-500 inline" />}
              {user.role === 'admin' ? 'Administrator' : user.email}
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-850 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Logout at bottom */}
        <div className="p-4 border-t border-slate-200/60 dark:border-slate-800/60">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
          >
            <FiLogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* MOBILE OVERLAY SIDEBAR */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-30 lg:hidden"
            />
            {/* Sidebar content */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-6 z-40 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl text-slate-950 dark:text-white">
                  <div className="p-2 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white shadow-md">
                    <FiInbox className="w-5 h-5" />
                  </div>
                  <span>Aura Tasks</span>
                </Link>
                <button onClick={toggleSidebar} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* User Card */}
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-800/50 flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold bg-gradient-to-tr ${getAvatarGradient(user.avatar)}`}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold truncate text-slate-900 dark:text-white">{user.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                </div>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 space-y-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={toggleSidebar}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-primary-500 text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                      }`
                    }
                  >
                    <item.icon className="w-5 h-5" />
                    {item.name}
                  </NavLink>
                ))}
              </nav>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all mt-auto"
              >
                <FiLogOut className="w-5 h-5" />
                Logout
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative z-10">
        
        {/* HEADER BAR */}
        <header className="sticky top-0 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60 z-20 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Mobile menu trigger */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              <FiMenu className="w-5 h-5" />
            </button>
            
            {/* Contextual path title */}
            <h1 className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-300">
              Welcome back, {user.name.split(' ')[0]}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-600 dark:text-slate-450 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-white dark:hover:bg-slate-900 transition-all shadow-sm"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileDropdownOpen(false);
                }}
                className="p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-600 dark:text-slate-450 hover:text-primary-500 dark:hover:text-primary-400 hover:bg-white dark:hover:bg-slate-900 transition-all shadow-sm relative"
              >
                <FiBell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-primary-500 border border-white dark:border-slate-950 rounded-full"></span>
                )}
              </button>

              {/* Notification Dropdown */}
              <AnimatePresence>
                {notificationsOpen && (
                  <>
                    <div className="fixed inset-0 z-20" onClick={() => setNotificationsOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-30 overflow-hidden"
                    >
                      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <span className="font-semibold text-sm">Notifications</span>
                        {unreadCount > 0 && (
                          <button onClick={markAllRead} className="text-xs text-primary-500 hover:text-primary-600 font-medium">
                            Mark all read
                          </button>
                        )}
                      </div>
                      <div className="max-h-60 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-6 text-center text-xs text-slate-400">No notifications</div>
                        ) : (
                          notifications.map((notif) => (
                            <div
                              key={notif.id}
                              className={`p-4 border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors ${
                                !notif.read ? 'bg-primary-500/[0.02]' : ''
                              }`}
                            >
                              <div className="flex justify-between items-start gap-1">
                                <span className={`text-xs font-semibold ${!notif.read ? 'text-primary-500' : 'text-slate-700 dark:text-slate-350'}`}>
                                  {notif.title}
                                </span>
                                <span className="text-[10px] text-slate-400 whitespace-nowrap">{notif.time}</span>
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{notif.message}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1.5 pr-3 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md text-slate-700 dark:text-slate-350 hover:bg-white dark:hover:bg-slate-900 transition-all shadow-sm"
              >
                <div className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center text-xs text-white font-bold bg-gradient-to-tr ${getAvatarGradient(user.avatar)}`}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-medium hidden md:inline truncate max-w-24">{user.name.split(' ')[0]}</span>
                <FiChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <AnimatePresence>
                {profileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-20" onClick={() => setProfileDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl z-30 py-1 overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <FiUser className="w-3.5 h-3.5" />
                        My Profile
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <FiSettings className="w-3.5 h-3.5" />
                        Settings
                      </Link>
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          handleLogout();
                        }}
                        className="flex items-center gap-2 w-full px-4 py-2 text-xs text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20 text-left transition-colors"
                      >
                        <FiLogOut className="w-3.5 h-3.5" />
                        Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* MAIN ROUTED VIEW AREA */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

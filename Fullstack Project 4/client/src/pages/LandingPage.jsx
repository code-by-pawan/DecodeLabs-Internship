import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiInbox, FiGrid, FiArrowRight, FiShield, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const { isDark } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <div className="min-h-screen relative bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden">
      
      {/* Mesh gradients for Vercel/Linear neon feel */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary-500/10 dark:bg-primary-500/5 blur-[150px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-[150px] pointer-events-none animate-pulse-slow" style={{ animationDelay: '3s' }}></div>
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark pointer-events-none"></div>

      {/* FLOATING TOP NAV */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-600 text-white shadow-md">
            <FiInbox className="w-5 h-5" />
          </div>
          <span className="font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-800 dark:from-white dark:to-slate-200">Aura</span>
          <span className="font-light text-slate-505 dark:text-slate-400">Tasks</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/about" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors">
            Contact
          </Link>
          <Link to={isAuthenticated ? '/dashboard' : '/login'}>
            <Button variant="glass" size="sm">
              {isAuthenticated ? 'Dashboard' : 'Sign In'}
            </Button>
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-16 flex flex-col items-center justify-center text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-3xl flex flex-col items-center"
        >
          {/* Version badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 mb-8"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Aura Tasks v1.0 Launching Today
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold tracking-tight font-sans bg-clip-text text-transparent bg-gradient-to-b from-slate-950 via-slate-800 to-slate-600 dark:from-white dark:via-slate-200 dark:to-slate-500 leading-[1.1] mb-6"
          >
            Manage Your Workflow <br />
            With Absolute <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-500 via-violet-500 to-indigo-500">Precision</span>.
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed mb-10"
          >
            A high-performance project hub featuring keyboard-centric flows, detailed sorting metrics, role security, 
            and interactive dashboards. Stop tracking, start delivering.
          </motion.p>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-20">
            <Link to={isAuthenticated ? '/dashboard' : '/register'}>
              <Button variant="primary" size="lg" className="gap-2 shadow-xl shadow-primary-500/20">
                Get Started for Free
                <FiArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg">
                Read Whitepaper
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Mockup Dashboard Container */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, type: 'spring', stiffness: 50 }}
          className="w-full max-w-5xl rounded-2xl border border-slate-200/80 dark:border-slate-800/85 bg-white/60 dark:bg-slate-900/60 shadow-2xl overflow-hidden aspect-[16/9] flex flex-col p-4 backdrop-blur-md"
        >
          {/* Toolbar */}
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800/60 pb-3 mb-3">
            <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-400/80"></div>
            <div className="ml-4 w-40 bg-slate-100 dark:bg-slate-800 h-5 rounded-lg"></div>
          </div>
          {/* Main content sketch */}
          <div className="flex-1 grid grid-cols-4 gap-4">
            <div className="col-span-1 border-r border-slate-100 dark:border-slate-800/50 pr-4 flex flex-col gap-2">
              <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded w-3/4"></div>
              <div className="h-8 bg-primary-500/10 dark:bg-primary-500/5 border border-primary-500/10 rounded-xl"></div>
              <div className="h-8 bg-slate-100 dark:bg-slate-800/50 rounded-xl"></div>
              <div className="h-8 bg-slate-100 dark:bg-slate-800/50 rounded-xl"></div>
            </div>
            <div className="col-span-3 flex flex-col gap-3">
              <div className="grid grid-cols-3 gap-3">
                <div className="h-16 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
                <div className="h-16 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
                <div className="h-16 bg-slate-100 dark:bg-slate-800 rounded-xl"></div>
              </div>
              <div className="h-full bg-slate-100/50 dark:bg-slate-800/20 border border-slate-200/25 dark:border-slate-850/50 rounded-xl p-4 flex flex-col gap-2">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
                <div className="h-8 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-lg"></div>
                <div className="h-8 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-lg"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-slate-200/40 dark:border-slate-900/60">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-400">
            Why Teams Choose Aura
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Everything you need to orchestrate high-fidelity projects.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="flex flex-col gap-4" hoverable={true}>
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 self-start">
              <FiGrid className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-950 dark:text-white">Responsive CRUD Hub</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Create, read, update, and delete tasks instantly. Customize categories, set priorities, and update statuses inside smooth popup modals.
            </p>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4" hoverable={true}>
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 self-start">
              <FiTrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-950 dark:text-white">Detailed Filtering & Sorting</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Search by title or description text keywords. Narrow down results using category tags, completion status, or sort by creation dates.
            </p>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4" hoverable={true}>
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 self-start">
              <FiShield className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-950 dark:text-white">Role-Based Gateways</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Protect your organizational data. Regular users enjoy clean task isolation, whereas system administrators gain total management controls.
            </p>
          </GlassCard>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-100 dark:border-slate-900 bg-white/10 dark:bg-slate-950/10 py-10 text-center text-xs text-slate-400 dark:text-slate-600">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Aura Tasks Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-primary-500 transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-primary-500 transition-colors">Contact Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

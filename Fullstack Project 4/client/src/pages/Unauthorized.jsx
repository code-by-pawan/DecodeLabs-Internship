import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiAlertTriangle, FiGrid } from 'react-icons/fi';
import Button from '../components/Button';

const Unauthorized = () => {
  return (
    <div className="min-h-screen relative flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden px-6">
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary-500/10 dark:bg-primary-500/5 blur-[80px] pointer-events-none animate-pulse-slow"></div>

      <div className="text-center relative z-10 max-w-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="inline-flex p-4.5 rounded-3xl bg-amber-500/10 text-amber-500 mb-6 border border-amber-500/20 shadow-sm"
        >
          <FiAlertTriangle className="w-12 h-12" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold tracking-tight font-sans bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-300"
        >
          Access Denied
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm text-slate-500 dark:text-slate-400 mt-3 mb-8 leading-relaxed"
        >
          You do not have the required permissions to view this resource. Please contact your system administrator if you believe this is an error.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Link to="/dashboard">
            <Button variant="primary" className="gap-2 shadow-lg shadow-primary-500/15">
              <FiGrid className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Unauthorized;

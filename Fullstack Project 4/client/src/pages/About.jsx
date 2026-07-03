import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiCpu, FiCompass, FiShield } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 },
  };

  const values = [
    { icon: FiUsers, title: 'Team Oriented', desc: 'Designed for fluid delegation and seamless team alignment.' },
    { icon: FiCpu, title: 'High Performance', desc: 'Sub-millisecond reactivity with modular React rendering paradigms.' },
    { icon: FiCompass, title: 'Sleek Navigation', desc: 'Minimal interfaces let you focus entirely on your core product goals.' },
    { icon: FiShield, title: 'Absolute Security', desc: 'Enterprise-grade hashing algorithms protect your workflow assets.' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-4">
      {/* Page Header */}
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-950 to-slate-700 dark:from-white dark:to-slate-350">
          About Aura Tasks
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-lg">
          Discover the technology, philosophy, and values behind our high-performance SaaS task tracker.
        </p>
      </div>

      {/* Main Info Card */}
      <GlassCard className="mb-8" hoverable={false}>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Our Core Mission</h2>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-450 mb-4">
          Aura Tasks was built to answer a simple question: why do productivity tools have to feel clunky, heavy, and slow? 
          We set out to create a dashboard inspired by the speed and fluidity of command-line tools and code editors.
        </p>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-450">
          By combining a modular MVC Express backend with a virtualized state-driven React client, Aura Tasks delivers 
          instant actions, responsive filters, and real-time updates without breaking your flow.
        </p>
      </GlassCard>

      {/* Grid of Values */}
      <h3 className="text-base font-bold text-slate-900 dark:text-white mb-6">Our Values</h3>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {values.map((v, i) => (
          <motion.div key={i} variants={itemVariants}>
            <GlassCard className="h-full flex items-start gap-4 p-5" hoverable={true}>
              <div className="p-2.5 rounded-xl bg-primary-500/10 text-primary-500 flex-shrink-0">
                <v.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{v.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-450 mt-1.5 leading-relaxed">{v.desc}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default About;

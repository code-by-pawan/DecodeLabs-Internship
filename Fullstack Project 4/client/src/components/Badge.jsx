import React from 'react';

const Badge = ({ type = 'status', value, className = '' }) => {
  const normalizedValue = String(value).toLowerCase();

  const getStatusStyles = (val) => {
    switch (val) {
      case 'todo':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20';
      case 'in-progress':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20';
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20';
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20';
    }
  };

  const getPriorityStyles = (val) => {
    switch (val) {
      case 'high':
        return 'bg-red-500/10 text-red-650 dark:text-red-400 border border-red-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20';
      case 'low':
        return 'bg-slate-500/10 text-slate-650 dark:text-slate-400 border border-slate-500/20';
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20';
    }
  };

  const getCategoryStyles = (val) => {
    switch (val) {
      case 'feature':
        return 'bg-purple-500/10 text-purple-650 dark:text-purple-400 border border-purple-500/20';
      case 'bug':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-450 border border-rose-500/20';
      case 'marketing':
        return 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20';
      case 'design':
        return 'bg-pink-500/10 text-pink-600 dark:text-pink-400 border border-pink-500/20';
      default:
        return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20';
    }
  };

  const styleFn =
    type === 'status'
      ? getStatusStyles
      : type === 'priority'
      ? getPriorityStyles
      : getCategoryStyles;

  const label =
    normalizedValue === 'in-progress'
      ? 'In Progress'
      : normalizedValue.charAt(0).toUpperCase() + normalizedValue.slice(1);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${styleFn(
        normalizedValue
      )} ${className}`}
    >
      {label}
    </span>
  );
};

export default Badge;

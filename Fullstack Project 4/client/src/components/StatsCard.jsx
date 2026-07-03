import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import GlassCard from './GlassCard';

const StatsCard = ({
  title,
  value = 0,
  icon: Icon,
  percentage,
  color = 'primary', // 'primary', 'amber', 'blue', 'emerald'
  description,
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Animate statistics counter
    const controls = animate(0, value, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplayValue(Math.floor(latest));
      },
    });

    return () => controls.stop();
  }, [value]);

  const getColorClasses = (col) => {
    const schemas = {
      primary: {
        text: 'text-primary-600 dark:text-primary-400',
        bg: 'bg-primary-500/10 dark:bg-primary-500/15',
        bar: 'bg-primary-500',
      },
      amber: {
        text: 'text-amber-600 dark:text-amber-400',
        bg: 'bg-amber-500/10 dark:bg-amber-500/15',
        bar: 'bg-amber-500',
      },
      blue: {
        text: 'text-blue-600 dark:text-blue-400',
        bg: 'bg-blue-500/10 dark:bg-blue-500/15',
        bar: 'bg-blue-500',
      },
      emerald: {
        text: 'text-emerald-600 dark:text-emerald-400',
        bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
        bar: 'bg-emerald-500',
      },
    };
    return schemas[col] || schemas.primary;
  };

  const currentTheme = getColorClasses(color);

  return (
    <GlassCard className="flex flex-col relative overflow-hidden" hoverable={true}>
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-xl ${currentTheme.bg} ${currentTheme.text}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans">
          {displayValue}
        </span>
        {percentage !== undefined && (
          <span className={`text-xs font-semibold ${currentTheme.text}`}>
            {percentage}%
          </span>
        )}
      </div>

      {percentage !== undefined ? (
        <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className={`h-full rounded-full ${currentTheme.bar}`}
          />
        </div>
      ) : null}

      {description && (
        <p className="text-xs text-slate-450 dark:text-slate-500 mt-1">{description}</p>
      )}
    </GlassCard>
  );
};

export default StatsCard;

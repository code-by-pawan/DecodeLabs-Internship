import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({
  children,
  className = '',
  hoverable = true,
  onClick,
  ...props
}) => {
  const CardComponent = onClick ? motion.div : 'div';

  const motionProps = onClick
    ? {
        whileHover: hoverable ? { y: -3, transition: { duration: 0.2 } } : {},
        whileTap: { scale: 0.99 },
        onClick,
      }
    : {};

  return (
    <CardComponent
      className={`rounded-2xl border bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-slate-200/50 dark:border-slate-800/50 shadow-premium dark:shadow-glass-dark p-6 transition-all duration-355 ${
        hoverable && !onClick ? 'hover:shadow-lg dark:hover:shadow-black/50 hover:border-slate-300/80 dark:hover:border-slate-700/85 hover:y-[-2px]' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...motionProps}
      {...props}
    >
      {children}
    </CardComponent>
  );
};

export default GlassCard;

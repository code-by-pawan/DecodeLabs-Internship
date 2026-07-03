import React from 'react';

const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = (key) => {
    if (type === 'table') {
      return (
        <div key={key} className="flex flex-col gap-3 py-4 border-b border-slate-100 dark:border-slate-800 animate-pulse">
          <div className="flex justify-between items-center gap-4">
            <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3" />
            <div className="h-4 bg-slate-250 dark:bg-slate-850 rounded-lg w-1/12" />
            <div className="h-4 bg-slate-250 dark:bg-slate-850 rounded-lg w-1/12" />
            <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-lg w-20" />
          </div>
          <div className="h-3.5 bg-slate-150 dark:bg-slate-850/60 rounded-lg w-3/4" />
        </div>
      );
    }

    if (type === 'stats') {
      return (
        <div key={key} className="rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-900/40 p-6 flex flex-col gap-4 animate-pulse">
          <div className="flex justify-between items-center">
            <div className="h-3.5 bg-slate-250 dark:bg-slate-800 rounded w-16" />
            <div className="h-8 w-8 bg-slate-200 dark:bg-slate-800 rounded-xl" />
          </div>
          <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded w-12" />
          <div className="h-1.5 bg-slate-150 dark:bg-slate-850 rounded-full w-full" />
        </div>
      );
    }

    // Default: task card skeleton
    return (
      <div
        key={key}
        className="rounded-2xl border border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-slate-900/50 p-6 flex flex-col gap-4 animate-pulse shadow-sm"
      >
        <div className="flex justify-between items-start gap-4">
          <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-lg w-2/3" />
          <div className="h-4 bg-slate-250 dark:bg-slate-850 rounded-full w-14" />
        </div>
        <div className="space-y-2">
          <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-lg w-full" />
          <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-lg w-4/5" />
        </div>
        <div className="flex items-center justify-between mt-2 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="h-3 bg-slate-250 dark:bg-slate-850 rounded w-16" />
          </div>
          <div className="h-3 bg-slate-250 dark:bg-slate-850 rounded w-20" />
        </div>
      </div>
    );
  };

  return (
    <div className={type === 'stats' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full' : 'space-y-4 w-full'}>
      {Array.from({ length: count }).map((_, index) => renderSkeleton(index))}
    </div>
  );
};

export default SkeletonLoader;

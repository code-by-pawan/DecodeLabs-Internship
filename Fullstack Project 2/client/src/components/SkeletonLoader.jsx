import React from 'react';

export const SkeletonPulse = ({ className = '' }) => (
  <div className={`skeleton-shimmer rounded ${className}`} />
);

export const SkeletonCard = () => (
  <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4 border border-zinc-200/5">
    <div className="flex justify-between items-center">
      <SkeletonPulse className="h-5 w-24" />
      <SkeletonPulse className="h-6 w-16 rounded-full" />
    </div>
    <SkeletonPulse className="h-6 w-3/4" />
    <SkeletonPulse className="h-4 w-full" />
    <SkeletonPulse className="h-4 w-5/6" />
    <div className="flex justify-between items-center mt-4 pt-4 border-t border-zinc-200/5">
      <div className="flex gap-2">
        <SkeletonPulse className="h-4 w-12" />
        <SkeletonPulse className="h-4 w-12" />
      </div>
      <SkeletonPulse className="h-8 w-8 rounded-full" />
    </div>
  </div>
);

export const SkeletonListRow = () => (
  <div className="flex items-center justify-between p-4 border-b border-zinc-200/5">
    <div className="flex items-center gap-4 flex-grow">
      <SkeletonPulse className="h-5 w-5 rounded" />
      <div className="flex-grow flex flex-col gap-2">
        <SkeletonPulse className="h-5 w-1/3" />
        <SkeletonPulse className="h-3.5 w-1/2" />
      </div>
    </div>
    <div className="flex items-center gap-6">
      <SkeletonPulse className="h-6 w-16 rounded-full" />
      <SkeletonPulse className="h-6 w-14 rounded-full" />
      <SkeletonPulse className="h-8 w-16 rounded-lg" />
    </div>
  </div>
);

export const SkeletonDashboard = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div className="space-y-2">
        <SkeletonPulse className="h-8 w-48" />
        <SkeletonPulse className="h-4.5 w-64" />
      </div>
      <SkeletonPulse className="h-10 w-28 rounded-xl" />
    </div>

    {/* Stat grid */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
          <div className="flex justify-between">
            <SkeletonPulse className="h-4 w-20" />
            <SkeletonPulse className="h-5 w-5 rounded-lg" />
          </div>
          <SkeletonPulse className="h-8 w-14" />
          <SkeletonPulse className="h-3.5 w-24" />
        </div>
      ))}
    </div>

    {/* Charts & lists */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-4">
        <SkeletonPulse className="h-6 w-32" />
        <div className="space-y-3 pt-2">
          {[1, 2, 3].map((i) => (
            <SkeletonListRow key={i} />
          ))}
        </div>
      </div>
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <SkeletonPulse className="h-6 w-24" />
        <div className="flex justify-center py-6">
          <SkeletonPulse className="h-28 w-28 rounded-full" />
        </div>
        <div className="space-y-3">
          <SkeletonPulse className="h-4 w-full" />
          <SkeletonPulse className="h-4 w-5/6" />
        </div>
      </div>
    </div>
  </div>
);

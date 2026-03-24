import React from 'react';

const LoadingSkeleton = ({ lines = 3 }) => (
    <div className="animate-pulse space-y-4">
      <div className="flex gap-4 items-center">
        <div className="w-12 h-12 bg-slate-200/60 rounded-2xl" />
        <div className="space-y-2 flex-1">
          <div className="h-4 bg-slate-200/60 rounded-md w-1/3" />
          <div className="h-3 bg-slate-100/80 rounded-md w-1/4" />
        </div>
      </div>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="h-4 bg-slate-100/80 rounded-md w-full" style={{ width: `${85 - i * 15}%` }} />
      ))}
    </div>
  );

  export default LoadingSkeleton;
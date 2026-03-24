import React from 'react';

const ChartCard = ({ title, subtitle, children, className = '' }) => (
    <div className={`bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] ${className}`}>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm font-medium text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>
        <button className="text-slate-400 hover:text-indigo-600 transition-colors p-2 rounded-xl hover:bg-slate-50">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
      <div className="relative">
        {children}
      </div>
    </div>
  );

  export default ChartCard;
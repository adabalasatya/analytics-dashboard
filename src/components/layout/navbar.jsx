import React from 'react';

const Header = () => (
    <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/80 shadow-[0_2px_20px_rgb(0,0,0,0.02)] px-8 py-4 mb-10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-linear-to-tr from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-linear-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent tracking-tight">
              Analytics Overview
            </h1>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mt-0.5">Dashboard Platform</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-800">Alex Morgan</p>
            <p className="text-xs text-slate-500 font-medium">Administrator</p>
          </div>
          <button className="relative w-10 h-10 rounded-full bg-linear-to-br from-slate-100 to-slate-50 border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:shadow-md hover:border-slate-300 transition-all active:scale-95 group">
            <span className="text-sm font-bold bg-linear-to-br from-indigo-600 to-violet-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform">AM</span>
          </button>
        </div>
      </div>
    </header>
  );

  export default Header;
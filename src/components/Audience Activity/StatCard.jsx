import React from 'react';

const StatCard = ({ label, value, trend, accent, delay = 0, icon }) => {
    const styles = {
      indigo: {
        bg: 'from-indigo-50/50 to-indigo-100/30',
        icon: 'from-indigo-500 to-violet-500',
        iconBg: 'bg-indigo-100/50',
        border: 'hover:border-indigo-200',
        trend: 'text-indigo-600',
        shadow: 'hover:shadow-indigo-500/10'
      },
      emerald: {
        bg: 'from-emerald-50/50 to-teal-100/30',
        icon: 'from-emerald-400 to-teal-500',
        iconBg: 'bg-emerald-100/50',
        border: 'hover:border-emerald-200',
        trend: 'text-emerald-600',
        shadow: 'hover:shadow-emerald-500/10'
      },
      amber: {
        bg: 'from-amber-50/50 to-orange-100/30',
        icon: 'from-amber-400 to-orange-500',
        iconBg: 'bg-amber-100/50',
        border: 'hover:border-amber-200',
        trend: 'text-amber-600',
        shadow: 'hover:shadow-amber-500/10'
      },
    };
    
    const current = styles[accent];
  
    return (
      <div 
        className={`group relative overflow-hidden bg-white/80 backdrop-blur-md rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 transition-all duration-500 hover:-translate-y-1.5 ${current.shadow} ${current.border}`}
        style={{ animationFillMode: 'both', animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms` }}
      >
        <div className={`absolute inset-0 bg-linear-to-br ${current.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        <div className="relative flex items-start justify-between">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-500">
              {label}
            </p>
            <div className="space-y-1">
              <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">
                {value}
              </h3>
              {trend !== undefined && (
                <div className="flex items-center gap-1.5 mt-2">
                  <span className={`flex items-center justify-center w-5 h-5 rounded-full ${trend > 0 ? 'bg-emerald-100/80 text-emerald-600' : 'bg-rose-100/80 text-rose-600'}`}>
                    <svg className={`w-3 h-3 ${trend > 0 ? '' : 'rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </span>
                  <span className="text-sm font-semibold text-slate-600">
                    <span className={trend > 0 ? 'text-emerald-600' : 'text-rose-600'}>{Math.abs(trend)}%</span> vs last month
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className={`w-12 h-12 rounded-2xl ${current.iconBg} flex items-center justify-center shadow-sm border border-white`}>
            <div className={`w-6 h-6 bg-linear-to-br ${current.icon} rounded-lg`} style={{ maskImage: icon, maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain', WebkitMaskImage: icon, WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', WebkitMaskSize: 'contain' }} />
          </div>
        </div>
      </div>
    );
  };

  export default StatCard;
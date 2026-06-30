import React from 'react';

export default function StatCard({ title, value, icon: Icon, colorClass }) {
  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-white/5 flex items-center shadow-xl hover:bg-slate-800/60 transition-colors">
      <div className={`p-4 rounded-xl mr-5 bg-slate-950/50 shadow-inner ${colorClass}`}>
        {Icon && <Icon size={28} />}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">{title}</h3>
        <div className={`text-3xl font-bold drop-shadow-md ${colorClass}`}>{value}</div>
      </div>
    </div>
  );
}

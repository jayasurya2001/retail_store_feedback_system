import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ListFilter, LogOut, Terminal } from 'lucide-react';

export default function Sidebar({ onLogout }) {
  return (
    <div className="w-64 bg-slate-950/80 backdrop-blur-xl border-r border-white/5 shadow-2xl flex flex-col z-20 flex-shrink-0">
      <div className="p-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <Terminal className="text-emerald-500" size={28} />
          <h1 className="text-xl font-bold text-white tracking-tight drop-shadow-sm">Nike Retail</h1>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <NavLink 
          to="/" 
          className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-semibold shadow-inner' : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent'}`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>
        <NavLink 
          to="/reviews" 
          className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 font-semibold shadow-inner' : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200 border border-transparent'}`}
        >
          <ListFilter size={20} />
          All Reviews
        </NavLink>
      </nav>

      <div className="p-4 border-t border-white/5">
        <button 
          onClick={onLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-900/30 hover:text-red-400 hover:border-red-900/50 border border-transparent transition-all"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </div>
  );
}

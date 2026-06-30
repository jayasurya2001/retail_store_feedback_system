import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function LocationChart({ analytics }) {
  if (!analytics || !analytics.location_performance || Object.keys(analytics.location_performance).length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-slate-500 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl">
        No location data available
      </div>
    );
  }

  // Transform object to array
  const data = Object.keys(analytics.location_performance).map(loc => {
    // extract city name from "Nike, Bangalore" -> "Bangalore"
    const city = loc.includes(',') ? loc.split(',')[1].trim() : loc;
    return {
      name: city,
      Positive: analytics.location_performance[loc].positive,
      Negative: analytics.location_performance[loc].negative,
      Neutral: analytics.location_performance[loc].neutral,
    };
  });

  return (
    <div className="h-80 bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-xl">
      <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider text-center drop-shadow-sm">Store Matrix</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip 
            cursor={{ fill: '#1e293b' }}
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }}
            itemStyle={{ color: '#f8fafc' }}
          />
          <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
          <Bar dataKey="Positive" fill="#10b981" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Negative" fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

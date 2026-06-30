import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#6366f1', '#8b5cf6', '#d946ef', '#f43f5e', '#f97316'];

export default function IssueChart({ analytics }) {
  if (!analytics || !analytics.tag_distribution || analytics.tag_distribution.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center text-slate-500 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl">
        No issue data available
      </div>
    );
  }

  const data = analytics.tag_distribution;

  return (
    <div className="h-80 bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-xl">
      <h3 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider text-center drop-shadow-sm">Operational Tags</h3>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }}
            itemStyle={{ color: '#f8fafc' }}
          />
          <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

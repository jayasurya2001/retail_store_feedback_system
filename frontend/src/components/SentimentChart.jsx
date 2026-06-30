import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = {
  POSITIVE: '#10b981', 
  NEUTRAL: '#f59e0b',  
  NEGATIVE: '#ef4444'  
};

export default function SentimentChart({ analytics }) {
  if (!analytics || (analytics.positive_count === 0 && analytics.negative_count === 0 && analytics.neutral_count === 0)) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-500 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl">
        No data available
      </div>
    );
  }

  const data = [
    { name: 'POSITIVE', value: analytics.positive_count },
    { name: 'NEUTRAL', value: analytics.neutral_count },
    { name: 'NEGATIVE', value: analytics.negative_count },
  ].filter(item => item.value > 0);

  return (
    <div className="h-80 bg-slate-900/60 backdrop-blur-md p-4 rounded-2xl border border-white/5 shadow-xl">
      <h3 className="text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider text-center drop-shadow-sm">Sentiment Distribution</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={75}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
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

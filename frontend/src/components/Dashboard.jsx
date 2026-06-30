import React from 'react';
import { Activity, AlertTriangle, AlertCircle } from 'lucide-react';
import StatCard from './StatCard';
import FeedbackGrid from './FeedbackGrid';
import SentimentChart from './SentimentChart';
import LocationChart from './LocationChart';
import IssueChart from './IssueChart';

export default function Dashboard({ analytics, feedbackLogs }) {
  return (
    <div className="flex-1 overflow-y-auto flex flex-col relative z-10 w-full">
      <div className="p-8 pb-4 sticky top-0 bg-transparent backdrop-blur-md z-20 border-b border-white/5 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Enterprise Analytics Hub</h2>
          <p className="text-slate-300 mt-1 drop-shadow-sm">Real-time Sentiment Intelligence.</p>
        </div>
        {/* <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-emerald-400 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-lg backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          SYSTEM ONLINE
        </div> */}
      </div>

      <div className="p-8 pt-6 flex-1 flex flex-col gap-6 w-full max-w-7xl mx-auto">
        
        {/* Top Metric Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Positive Sentiment" 
            value={analytics ? `${analytics.positive_percentage}%` : '--%'} 
            icon={Activity} 
            colorClass="text-emerald-400" 
          />
          <StatCard 
            title="Critical Alerts" 
            value={analytics ? analytics.negative_count : '--'} 
            icon={AlertCircle} 
            colorClass="text-red-400" 
          />
          <StatCard 
            title="Primary Issue" 
            value={analytics ? (analytics.top_complaint_tag !== "None" ? analytics.top_complaint_tag : "Healthy") : '--'} 
            icon={AlertTriangle} 
            colorClass="text-amber-400" 
          />
        </div>

        {/* Middle Charts Row (3-column layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <SentimentChart analytics={analytics} />
          </div>
          <div className="lg:col-span-1">
            <LocationChart analytics={analytics} />
          </div>
          <div className="lg:col-span-1">
            <IssueChart analytics={analytics} />
          </div>
        </div>

        {/* Bottom Grid Row - Limited to 5 */}
        <div className="flex-1 flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-200 text-lg drop-shadow-sm">Recent Streaming Events</h3>
            <span className="text-slate-400 text-sm bg-slate-900/50 px-3 py-1 rounded-full border border-white/5 shadow-inner">Showing top 5 events</span>
          </div>
          <FeedbackGrid data={feedbackLogs.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}

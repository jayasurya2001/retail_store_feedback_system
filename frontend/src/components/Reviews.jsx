import React, { useState, useMemo } from 'react';
import FeedbackGrid from './FeedbackGrid';
import { Filter } from 'lucide-react';

export default function Reviews({ feedbackLogs }) {
  const [filterSentiment, setFilterSentiment] = useState('ALL');
  const [filterTag, setFilterTag] = useState('ALL');
  const [filterLocation, setFilterLocation] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('NEWEST');

  const filteredLogs = useMemo(() => {
    let result = [...feedbackLogs];

    if (filterSentiment !== 'ALL') {
      result = result.filter(log => log.calculated_sentiment === filterSentiment);
    }
    if (filterTag !== 'ALL') {
      result = result.filter(log => log.dominant_tag === filterTag);
    }
    if (filterLocation !== 'ALL') {
      result = result.filter(log => log.store_location === filterLocation);
    }
    if (sortOrder === 'OLDEST') {
      result = result.reverse(); 
    }

    return result;
  }, [feedbackLogs, filterSentiment, filterTag, filterLocation, sortOrder]);

  return (
    <div className="flex-1 overflow-y-auto flex flex-col relative z-10 w-full">
      <div className="p-8 pb-4 sticky top-0 bg-transparent backdrop-blur-md z-20 border-b border-white/5 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight drop-shadow-md">Review Database</h2>
          <p className="text-slate-300 mt-1 drop-shadow-sm">Explore and filter historical customer feedback.</p>
        </div>
      </div>

      <div className="p-8 pt-6 flex-1 flex flex-col gap-6 w-full max-w-7xl mx-auto">
        
        {/* Filters Box */}
        <div className="bg-slate-900/60 p-6 rounded-2xl border border-white/5 shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-2 mb-4 text-slate-300 font-semibold drop-shadow-sm">
            <Filter size={18} />
            <h3>Advanced Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Sentiment</label>
              <select value={filterSentiment} onChange={e => setFilterSentiment(e.target.value)} className="w-full bg-slate-950/80 border border-slate-700/50 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 shadow-inner">
                <option value="ALL">All Sentiments</option>
                <option value="POSITIVE">Positive</option>
                <option value="NEUTRAL">Neutral</option>
                <option value="NEGATIVE">Negative</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Tag</label>
              <select value={filterTag} onChange={e => setFilterTag(e.target.value)} className="w-full bg-slate-950/80 border border-slate-700/50 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 shadow-inner">
                <option value="ALL">All Tags</option>
                <option value="Staff">Staff</option>
                <option value="Product">Product</option>
                <option value="Wait-Time">Wait-Time</option>
                <option value="General">General</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Location</label>
              <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)} className="w-full bg-slate-950/80 border border-slate-700/50 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 shadow-inner">
                <option value="ALL">All Locations</option>
                <option value="Nike, Bangalore">Nike, Bangalore</option>
                <option value="Nike, Mumbai">Nike, Mumbai</option>
                <option value="Nike, Delhi">Nike, Delhi</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Sort Order</label>
              <select value={sortOrder} onChange={e => setSortOrder(e.target.value)} className="w-full bg-slate-950/80 border border-slate-700/50 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500 shadow-inner">
                <option value="NEWEST">Newest First</option>
                <option value="OLDEST">Oldest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Feedback Grid */}
        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-200 text-lg drop-shadow-sm">Results ({filteredLogs.length})</h3>
          </div>
          <FeedbackGrid data={filteredLogs} />
        </div>

      </div>
    </div>
  );
}

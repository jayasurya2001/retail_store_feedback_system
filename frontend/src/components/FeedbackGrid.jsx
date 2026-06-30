import React, { useState } from 'react';
import { Clock, X, Building2, Ticket, Mail, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function FeedbackGrid({ data }) {
  const [selectedReview, setSelectedReview] = useState(null);
  const [crmOption, setCrmOption] = useState('Alice Johnson');
  const [isSending, setIsSending] = useState(false);

  if (!data || data.length === 0) {
    return <div className="text-slate-500 p-6 text-center">No feedback entries found.</div>;
  }

  const handleSendToCRM = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      toast.success(`Ticket successfully assigned to ${crmOption}!`);
      setSelectedReview(null);
    }, 1500);
  };

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-white/5 bg-slate-900/60 backdrop-blur-md shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-950/80 border-b border-white/5 sticky top-0 z-10 backdrop-blur-md">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-300 uppercase tracking-wider drop-shadow-sm">Date</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-300 uppercase tracking-wider drop-shadow-sm">Customer</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-300 uppercase tracking-wider drop-shadow-sm">Location</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-300 uppercase tracking-wider drop-shadow-sm w-1/3">Feedback</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-300 uppercase tracking-wider drop-shadow-sm">Sentiment</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-300 uppercase tracking-wider drop-shadow-sm">Tag</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {data.map(item => {
              const date = new Date(item.submission_date);
              const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric'}) + ' ' + 
                                    date.toLocaleTimeString('en-US', {hour: '2-digit', minute:'2-digit'});
              
              let sentimentClass = "bg-slate-800 text-slate-300 border-slate-700";
              if (item.calculated_sentiment === "POSITIVE") sentimentClass = "bg-emerald-900/40 text-emerald-400 border border-emerald-800/50";
              if (item.calculated_sentiment === "NEGATIVE") sentimentClass = "bg-red-900/40 text-red-400 border border-red-800/50";
              if (item.calculated_sentiment === "NEUTRAL") sentimentClass = "bg-amber-900/40 text-amber-400 border border-amber-800/50";

              let tagClass = "bg-slate-800 text-slate-400 border-slate-700";
              if (item.dominant_tag === "Wait-Time") tagClass = "bg-purple-900/40 text-purple-400 border-purple-800/50";
              else if (item.dominant_tag === "Product") tagClass = "bg-blue-900/40 text-blue-400 border-blue-800/50";
              else if (item.dominant_tag === "Staff") tagClass = "bg-indigo-900/40 text-indigo-400 border-indigo-800/50";

              return (
                <tr 
                  key={item.id} 
                  onClick={() => setSelectedReview(item)}
                  className="hover:bg-slate-800/40 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-slate-400 flex items-center gap-2">
                    <Clock size={14} className="text-slate-500" />
                    {formattedDate}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-200">{item.customer_name}</td>
                  <td className="px-6 py-4 text-slate-400 whitespace-nowrap">{item.store_location}</td>
                  <td className="px-6 py-4 text-slate-300 pr-8 leading-relaxed max-w-sm truncate" title={item.raw_text}>
                    {item.raw_text}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${sentimentClass} shadow-sm`}>
                      {item.calculated_sentiment}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded text-xs font-semibold border ${tagClass} shadow-sm`}>
                      {item.dominant_tag}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detail Modal Overlay */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900/90 border border-white/10 rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col animate-fade-in">
            
            <div className="flex justify-between items-center p-6 border-b border-white/5 bg-slate-800/30">
              <h2 className="text-xl font-bold text-white drop-shadow-sm">Review Details</h2>
              <button onClick={() => setSelectedReview(null)} className="text-slate-400 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Customer</label>
                  <p className="text-lg text-slate-200">{selectedReview.customer_name}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Email</label>
                  <p className="text-slate-300 flex items-center gap-2">
                    <Mail size={16} className="text-slate-500"/> 
                    {selectedReview.email || 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Location</label>
                  <p className="text-slate-300 flex items-center gap-2">
                    <Building2 size={16} className="text-slate-500"/>
                    {selectedReview.store_location}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Receipt #</label>
                  <p className="text-slate-300 flex items-center gap-2">
                    <Ticket size={16} className="text-slate-500"/>
                    {selectedReview.receipt_number || 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Product</label>
                  <p className="text-slate-300">{selectedReview.product_name || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">NPS Score</label>
                  <p className="text-slate-300">{selectedReview.nps_score ? `${selectedReview.nps_score} / 10` : 'N/A'}</p>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Raw Feedback</label>
                <div className="bg-slate-950/50 p-4 rounded-xl border border-white/5 text-slate-300 leading-relaxed italic">
                  "{selectedReview.raw_text}"
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="flex-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Assign to CRM</label>
                  <select 
                    value={crmOption}
                    onChange={(e) => setCrmOption(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-700/50 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-indigo-500 shadow-inner"
                  >
                    <option value="Alice Johnson">Alice Johnson</option>
                    <option value="Bob Smith">Bob Smith</option>
                    <option value="Charlie Davis">Charlie Davis</option>
                    <option value="Diana Prince">Diana Prince</option>
                  </select>
                </div>
                <div className="flex items-end mt-5">
                  <button 
                    onClick={handleSendToCRM}
                    disabled={isSending}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-semibold py-2.5 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all active:scale-95"
                  >
                    {isSending ? 'Sending...' : (
                      <>
                        Send Ticket
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

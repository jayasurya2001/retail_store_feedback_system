import React, { useEffect, useState, useCallback, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { fetchAnalytics, fetchFeedback } from './services/api';

import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Reviews from './components/Reviews';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [feedbackLogs, setFeedbackLogs] = useState([]);
  const wsRef = useRef(null);

  const loadData = useCallback(async () => {
    try {
      const [analyticsData, feedbackData] = await Promise.all([
        fetchAnalytics(),
        fetchFeedback()
      ]);
      setAnalytics(analyticsData);
      setFeedbackLogs(feedbackData);
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();

      const ws = new WebSocket("ws://localhost:8000/api/ws");
      ws.onmessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.type === "new_feedback") {
          const newFeedback = message.data;
          
          if (newFeedback.calculated_sentiment === 'NEGATIVE') {
            toast.error(`Critical: ${newFeedback.dominant_tag} issue reported at ${newFeedback.store_location}`);
          } else if (newFeedback.calculated_sentiment === 'POSITIVE') {
            toast.success(`Praise: ${newFeedback.dominant_tag} at ${newFeedback.store_location}`);
          } else {
            toast(`Neutral feedback at ${newFeedback.store_location}`, { icon: 'ℹ️' });
          }

          setFeedbackLogs(prev => [newFeedback, ...prev]);
          loadData();
        }
      };

      wsRef.current = ws;

      return () => {
        if (wsRef.current) {
          wsRef.current.close();
        }
      };
    }
  }, [isAuthenticated, loadData]);

  if (!isAuthenticated) {
    return (
      <>
        <Toaster position="top-right" />
        <Login onLogin={() => setIsAuthenticated(true)} />
      </>
    );
  }

  return (
    <Router>
      {/* Enterprise Background Wrapper */}
      <div className="flex h-screen w-full text-slate-200 overflow-hidden font-sans selection:bg-indigo-500/30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-indigo-950 to-slate-950">
        <Toaster position="top-right" toastOptions={{
          style: {
            background: '#0f172a',
            color: '#f8fafc',
            border: '1px solid #1e293b'
          }
        }} />
        
        <Sidebar onLogout={() => setIsAuthenticated(false)} />
        
        <Routes>
          <Route path="/" element={<Dashboard analytics={analytics} feedbackLogs={feedbackLogs} />} />
          <Route path="/reviews" element={<Reviews feedbackLogs={feedbackLogs} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

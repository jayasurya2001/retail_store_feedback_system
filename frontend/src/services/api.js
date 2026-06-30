import axios from 'axios';

const API_BASE = "http://localhost:8000/api";

export const api = axios.create({
  baseURL: API_BASE,
});

export const login = (creds) => api.post('/login', creds).then(res => res.data);
export const fetchAnalytics = () => api.get('/admin/analytics').then(res => res.data);
export const fetchFeedback = () => api.get('/feedback').then(res => res.data);
export const submitFeedback = (data) => api.post('/feedback/submit', data).then(res => res.data);

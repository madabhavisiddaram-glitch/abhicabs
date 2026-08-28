import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1' });

export const getLeads = (params) => api.get('/leads', { params }).then((r) => r.data);
export const getLead = (id) => api.get(`/leads/${id}`).then((r) => r.data);
export const updateLeadStatus = (id, status) => api.patch(`/leads/${id}/status`, { status }).then((r) => r.data);
export const getStats = () => api.get('/leads/stats/summary').then((r) => r.data);

export default api;

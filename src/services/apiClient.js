import axios from 'axios';

export const opportunitySource = (import.meta.env.VITE_OPPORTUNITY_SOURCE || 'jobicy').toLowerCase();

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 110000,
  headers: { Accept: 'application/json' },
});

export default apiClient;

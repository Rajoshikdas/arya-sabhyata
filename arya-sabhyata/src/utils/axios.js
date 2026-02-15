import axios from 'axios';

const api = axios.create({
  baseURL: 'https://landing-page-02pm.onrender.com/api',
});

// Request interceptor for adding the bearer token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
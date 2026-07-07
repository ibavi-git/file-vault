import axios from 'axios';
import { getToken } from '../utils/tokenStorage.js';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Request failed';
    error.friendlyMessage = message;

    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('cloudvault:unauthorized'));
    }

    return Promise.reject(error);
  }
);

export default api;

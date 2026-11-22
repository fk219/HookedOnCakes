import axios from 'axios';

const fallback = import.meta.env.DEV ? 'http://localhost:5000' : window.location.origin;
const baseURL = (import.meta.env.VITE_BACKEND_URL || fallback).replace(/\/$/, '');

export const api = axios.create({
  baseURL,
  timeout: 45000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hoc_admin_token') || '';
  if (token && !config.headers?.Authorization && !config.headers?.token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


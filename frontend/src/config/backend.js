const fallback = import.meta.env.DEV ? 'http://localhost:5000' : window.location.origin;

export const backendURL = (import.meta.env.VITE_BACKEND_URL || fallback).replace(/\/$/, '');

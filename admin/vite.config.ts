import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // base tells Vite that the app is served from /admin/ on the backend
  // This prefixes all asset URLs so they resolve correctly at yourdomain.com/admin/
  base: '/admin/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});

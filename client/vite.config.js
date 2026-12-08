import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Project root (client/)
  root: '.',

  server: {
    port: 3000,          // Vite dev server
    open: true,
    // 🚀 Proxy API calls to the Express backend
    proxy: {
      // Anything that starts with /api will be forwarded
      // to the backend that listens on http://localhost:4000
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        secure: false,
      },
    },
  },

  // Build output
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
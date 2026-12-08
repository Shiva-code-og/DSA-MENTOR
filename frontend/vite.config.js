import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
    proxy: {
      '/api': process.env.API_PROXY_TARGET || 'http://localhost:5001'
    }
  }
});

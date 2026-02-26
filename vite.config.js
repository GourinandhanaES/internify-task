import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://prod.internify.cloud',
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
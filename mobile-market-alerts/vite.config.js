import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Same port Create React App used.
    port: 3000,
    // Replaces CRA's "proxy" setting: /api requests go to the local Flask backend.
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
  build: {
    // Same output folder Create React App used, so hosting settings keep working.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});

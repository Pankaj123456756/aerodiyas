import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true
      }
    }
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        taxiway: resolve(__dirname, 'taxiway-edge.html'),
        runway: resolve(__dirname, 'runway-edge.html'),
        unidirectional: resolve(__dirname, 'unidirectional-elevated.html'),
        about: resolve(__dirname, 'about-us.html'),
        solutions: resolve(__dirname, 'solutions.html'),
        services: resolve(__dirname, 'services.html'),
        certifications: resolve(__dirname, 'certifications.html'),
        contact: resolve(__dirname, 'contact-us.html'),
        products: resolve(__dirname, 'products.html'),
        resources: resolve(__dirname, 'client-resources.html'),
        language: resolve(__dirname, 'language.html'),
        login: resolve(__dirname, 'login.html')
      }
    }
  }
});

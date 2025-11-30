import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Ensures assets are linked relatively for GitHub Pages
  build: {
    outDir: 'dist',
  },
  define: {
    // Polyfill for process.env in some environments if needed, 
    // though import.meta.env is preferred in Vite.
    'process.env': {} 
  }
});
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures assets resolve cleanly on GitHub Pages under any repository subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
  },
});

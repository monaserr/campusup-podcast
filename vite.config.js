import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' so the built dist/ can be served from any static folder
// (or opened from a sub-path) without server rewrites. Routing uses
// HashRouter for the same reason — see src/main.jsx and README.md.
export default defineConfig({
  plugins: [react()],
  base: './',
});

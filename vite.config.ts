import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ensures assets and routes resolve correctly on GitHub Pages
// whether hosted at a custom domain, user root site, or /<repo-name>/ subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});

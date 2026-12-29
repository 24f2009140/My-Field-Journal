import { defineConfig } from 'vite';

export default defineConfig({
  // Relative base works identically on both:
  // - https://24f2009140.github.io/
  // - https://24f2009140.github.io/My-Field-Journal/
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    sourcemap: false,
  },
  server: {
    port: 5173,
    open: false,
  },
});

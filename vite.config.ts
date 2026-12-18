import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        slideshow: resolve(__dirname, 'slideshow.html'),
      },
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        video: path.resolve(__dirname, 'video.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    host: true,
  },
});

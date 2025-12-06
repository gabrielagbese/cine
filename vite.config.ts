import { resolve } from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      // Proxy TMDB images to bypass CORS for Three.js textures
      '/tmdb-images': {
        target: 'https://image.tmdb.org/t/p',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/tmdb-images/, ''),
        secure: true,
      },
      // Proxy YouTube thumbnails to bypass CORS
      '/yt-thumb': {
        target: 'https://img.youtube.com/vi',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/yt-thumb/, ''),
        secure: true,
      },
    },
  },
  optimizeDeps: {
    include: ['@theatre/core', '@theatre/studio', '@theatre/r3f'],
  },
})

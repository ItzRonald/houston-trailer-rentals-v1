import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // three.js + drei form a ~885 kB vendor chunk. It is deliberately code-split
    // (lazy-loaded only when a 3D scene mounts on desktop/in-view) and never ships
    // in the initial bundle, so the default 500 kB warning does not apply here.
    chunkSizeWarningLimit: 1000,
  },
})

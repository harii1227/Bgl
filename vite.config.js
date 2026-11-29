import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D scenes (three.js) are lazy-loaded in their own chunk.
    chunkSizeWarningLimit: 1200,
  },
})

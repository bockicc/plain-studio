import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages-friendly by default; override with VITE_BASE when deploying to a subpath.
  base: process.env.VITE_BASE ?? './',
  plugins: [react(), tailwindcss()],
})

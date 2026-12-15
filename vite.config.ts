import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The repository is <account>.github.io, so GitHub Pages serves it from the root
  base: '/',
  plugins: [react()],
})

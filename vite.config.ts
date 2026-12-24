import { defineConfig } from 'vite'
import { gallery } from './scripts/gallery.ts'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), gallery()],
})

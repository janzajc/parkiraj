import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Podatki o ~16.000 parkiriščih se naložijo kot JSON.parse (hitreje kot JS objekt).
  json: { stringify: true },
  build: { chunkSizeWarningLimit: 2000 },
})

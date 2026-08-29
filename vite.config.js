import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <--- 1. Import this

export default defineConfig({
  base: '/weather_dashboard_assesment_frontend/',
  plugins: [
    react(),
    tailwindcss(), 
  ],
})
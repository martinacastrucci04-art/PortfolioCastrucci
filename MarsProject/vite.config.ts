import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite settings, docs at https://vite.dev/config/
export default defineConfig({
  // Lets Vite build the React code
  plugins: [react()],
  // BASE_PATH is set when the site goes in a sub-folder, like /PortfolioCastrucci/, otherwise it is /
  base: process.env.BASE_PATH ?? '/',
})

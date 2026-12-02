import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set BASE_PATH (e.g. /PortfolioCastrucci/) when deploying to a sub-folder.
  base: process.env.BASE_PATH ?? '/',
})

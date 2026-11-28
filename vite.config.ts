import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base is set to '/app-time-tracker/' for GitHub Pages deployment.
// If you rename the repo, update this value to match.
export default defineConfig({
  base: '/app-time-tracker/',
  plugins: [react()],
})

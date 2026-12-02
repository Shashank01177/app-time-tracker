import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base is set to './' so assets load properly in both GitHub Pages and Capacitor Android APK.
export default defineConfig({
  base: './',
  plugins: [react()],
})

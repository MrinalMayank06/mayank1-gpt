import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true, // fail if port is already in use
    hmr: {
      protocol: 'ws',
      host: 'localhost',
      port: 5173, // same as dev server port
      timeout: 30000, // optional timeout setting
    }
  }
})

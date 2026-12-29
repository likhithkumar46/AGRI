import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { sarvamProxyPlugin } from './server/sarvamPlugin.mjs'

export default defineConfig({
  plugins: [react(), tailwindcss(), sarvamProxyPlugin()],
  resolve: {
    preserveSymlinks: true,
  },
  server: {
    port: 5173,
    host: true,
    watch: {
      ignored: ['**/release/**'],
    },
  },
})

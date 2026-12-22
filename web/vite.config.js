import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import linkPreview, { site } from './linkPreview.js'

export default defineConfig({
  plugins: [react(), linkPreview()],
  // The preview on your computer shows the live prices and holds.
  server: { proxy: { '/api/stock': { target: site, changeOrigin: true } } },
})

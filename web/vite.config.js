import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import linkPreview from './linkPreview.js'

export default defineConfig({
  plugins: [react(), linkPreview()],
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link previews need a full image address. SITE_URL wins, then the one Netlify or Cloudflare Pages sets.
const site = (process.env.SITE_URL || process.env.URL || process.env.CF_PAGES_URL || '').replace(/\/+$/, '')

const linkPreview = {
  name: 'link-preview',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replaceAll('%SITE%', site),
  },
}

export default defineConfig({
  plugins: [react(), linkPreview],
})

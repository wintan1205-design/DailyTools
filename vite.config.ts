import type {} from 'vite-react-ssg/node'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// Alamat website untuk canonical URL, Open Graph, dan sitemap.
// Alamat resmi: https://sakukira.netlify.app. Bisa diganti lewat variabel `SITE_URL`
// (misalnya saat nanti memakai domain sendiri).
const siteUrl = (process.env.SITE_URL || 'https://sakukira.netlify.app').replace(/\/+$/, '')

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  ssgOptions: {
    entry: 'src/main.tsx',
    dirStyle: 'flat',
  },
})

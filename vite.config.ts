import type {} from 'vite-react-ssg/node'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// Alamat website untuk canonical URL, Open Graph, dan sitemap.
// Di Netlify, variabel `URL` otomatis berisi alamat utama website.
// Bisa juga diatur manual lewat variabel `SITE_URL`.
const siteUrl = (process.env.SITE_URL || process.env.URL || 'https://dailytoolsid.netlify.app').replace(/\/+$/, '')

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

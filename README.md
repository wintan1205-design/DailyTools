# SakuKira

Website: https://sakukira.netlify.app

**50+ Alat Praktis Harian.** Platform alat bantu online gratis untuk kebutuhan sehari-hari di Indonesia.

Status: **Phase 1 (fondasi)** selesai. Halaman tools (kalkulator dll.) dibuat mulai Phase 2.

## Teknologi

React + TypeScript + Vite + Tailwind CSS + Lucide React. Setiap halaman dibuat menjadi file HTML jadi saat build
(prerender dengan `vite-react-ssg`), supaya judul dan meta tag terbaca oleh Google.

## Struktur folder

```
src/
  config/        Info website (nama, URL, placeholder kontak) dan menu
  data/          Daftar 7 kategori dan 50 tools (satu sumber data untuk semua halaman)
  lib/           Fungsi bantu: pencarian, localStorage
  hooks/         Tema gelap/terang, favorit, riwayat, pencarian
  components/
    layout/      Header, menu HP, footer, logo, tombol tema
    search/      Kotak pencarian dan dialog pencarian
    tools/       Kartu tools, kartu kategori, tombol favorit
    seo/         Komponen meta tag (title, description, canonical, Open Graph)
    ui/          Komponen kecil (Container, Breadcrumbs, Badge, judul section)
  pages/         Homepage, halaman kategori, halaman informasi, 404
  routes.tsx     Daftar semua halaman
scripts/
  postbuild.mjs  Membuat sitemap.xml dan robots.txt setelah build
```

## Perintah

```
npm install
npm run dev       # mode pengembangan
npm run build     # build + prerender ke folder dist/
npm run preview   # lihat hasil build
```

## Deploy ke Netlify

Pengaturan sudah ada di `netlify.toml` (build: `npm run build`, folder: `dist`). Canonical URL dan sitemap memakai
alamat resmi `https://sakukira.netlify.app`. Jika nanti memakai domain sendiri, atur variabel lingkungan `SITE_URL`
(contoh: `https://sakukira.id`).

## Logo dan favicon

Ikon logo diambil langsung dari gambar logo asli (`scripts/brand/logo-sakukira-sumber.jpg`), dipotong dan dijadikan PNG
transparan dengan `python3 scripts/brand/cut-logo.py scripts/brand/logo-sakukira-sumber.jpg scripts/brand/logo-sakukira-master.png`.
Header/footer memakai `src/assets/logo-sakukira.png` (192 px). Favicon, apple-touch-icon, dan og-image dibuat ulang dengan
`node scripts/brand-assets.mjs` (butuh Playwright + Chromium).

## Menambah tools (Phase 2 dan seterusnya)

1. Buat halaman tools dan daftarkan di `src/routes.tsx`.
2. Ubah `status` tools tersebut di `src/data/tools.ts` dari `'coming-soon'` menjadi `'available'`.
3. Panggil `addRecentTool(slug)` saat halaman tools dibuka agar muncul di "Recently Used".

## Yang masih placeholder

Email kontak, nama pengelola, dan tanggal pembaruan kebijakan ada di `src/config/site.ts`. Isi setelah informasinya
tersedia.

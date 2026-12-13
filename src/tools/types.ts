import type { ComponentType } from 'react'

/**
 * Isi halaman sebuah tools. Setiap tools wajib punya teks sendiri
 * (tidak boleh menyalin dari tools lain) agar bermanfaat dan baik untuk SEO.
 */
export interface ToolPageContent {
  /** Harus sama dengan slug di src/data/tools.ts. */
  slug: string
  /** Judul di Google dan tab browser (tanpa nama brand, ditambahkan otomatis). */
  seoTitle: string
  /** Meta description: 120–160 karakter, unik per tools. */
  seoDescription: string
  /** Paragraf singkat di bawah judul halaman. */
  intro: string
  /** Langkah cara penggunaan, berurutan. */
  howTo: string[]
  /** Contoh perhitungan dengan angka nyata. */
  examples: ToolExample[]
  /** Penjelasan tambahan, misalnya rumus yang dipakai. */
  about?: { title: string; paragraphs: string[]; formula?: string[]; table?: ToolTable }
  faqs: { question: string; answer: string }[]
  /** Slug tools terkait (boleh yang belum tersedia, otomatis berlabel "Segera hadir"). */
  related: string[]
}

/** Tabel sederhana di bagian penjelasan, misalnya tabel faktor konversi satuan. */
export interface ToolTable {
  caption: string
  headers: string[]
  rows: string[][]
}

export interface ToolExample {
  title: string
  description: string
  /** code: nilai berupa kode panjang tanpa spasi (URL, Base64, UUID), huruf monospace dan boleh dipotong agar tidak melebar di HP. */
  rows: { label: string; value: string; strong?: boolean; code?: boolean }[]
}

/** Satu halaman tools yang sudah berfungsi: isi + komponen kalkulatornya. */
export interface ToolPageDefinition {
  content: ToolPageContent
  Component: ComponentType
}

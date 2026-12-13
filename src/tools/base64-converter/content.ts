import type { ToolPageContent } from '@/tools/types'

export const base64Content: ToolPageContent = {
  slug: 'base64-converter',
  seoTitle: 'Base64 Converter: Encode dan Decode Base64 Online (UTF-8)',
  seoDescription:
    'Ubah teks ke Base64 atau decode Base64 kembali ke teks asli. Mendukung UTF-8 penuh, termasuk huruf beraksen dan emoji. Cepat, gratis, diproses di browser.',
  intro:
    'Konversi teks ke format Base64 atau terjemahkan string Base64 kembali menjadi teks yang bisa dibaca. Mendukung UTF-8 penuh sehingga huruf beraksen, aksara non-Latin, dan emoji tidak rusak.',
  howTo: [
    'Pilih mode Encode ke Base64 atau Decode dari Base64.',
    'Ketik atau tempel teks (untuk encode) atau string Base64 (untuk decode).',
    'Tekan Konversi. Hasil serta jumlah karakter awal dan akhir muncul di bagian Hasil.',
    'Ganti mode atau ubah teks kapan saja, hasil langsung diperbarui.',
    'Tekan Salin hasil untuk menyalin seluruh hasil konversi.',
  ],
  examples: [
    {
      title: 'Encode ke Base64',
      description: 'Input: "DailyToolsID" (12 karakter)',
      rows: [
        { label: '12 byte → 16 karakter Base64', value: 'tanpa tanda =' },
        { label: 'Hasil', value: 'RGFpbHlUb29sc0lE', strong: true, code: true },
      ],
    },
    {
      title: 'Decode dari Base64',
      description: 'Input: "RGFpbHlUb29sc0lE"',
      rows: [
        { label: 'Jumlah karakter', value: '16 → 12' },
        { label: 'Hasil', value: 'DailyToolsID', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara kerja Base64',
    formula: [
      'Encode: teks → byte UTF-8 (TextEncoder) → Base64 (btoa)',
      'Decode: Base64 → byte (atob) → teks UTF-8 (TextDecoder)',
      'Setiap 3 byte menjadi 4 karakter Base64; sisa diisi tanda =',
    ],
    paragraphs: [
      'Base64 mengubah data menjadi 64 karakter aman (A–Z, a–z, 0–9, + dan /) sehingga bisa dikirim lewat email, JSON, atau URL tanpa rusak. Base64 bukan enkripsi: siapa pun bisa men-decode-nya, jadi jangan dipakai untuk menyembunyikan password.',
      'Teks diubah dulu ke byte UTF-8, baru ke Base64. Dengan cara ini huruf seperti é dan emoji seperti 😀 tidak memicu error, masalah yang sering terjadi jika memakai btoa saja.',
      'Saat decode, spasi dan Enter (termasuk di tengah, seperti Base64 dari email yang dipotong per baris) dibuang otomatis. Varian URL-safe (memakai - dan _) dan Base64 tanpa tanda = di akhir juga diterima.',
      'Jika Base64 berisi karakter yang tidak sah, atau isinya ternyata file (misalnya gambar) dan bukan teks, tools ini menampilkan pesan yang jelas, bukan hasil yang rusak.',
    ],
  },
  faqs: [
    {
      question: 'Apakah Base64 sama dengan enkripsi?',
      answer:
        'Tidak. Base64 hanya mengubah bentuk data agar aman dikirim. Siapa pun bisa mengembalikannya ke teks asli tanpa kunci, jadi jangan dipakai untuk menyimpan data rahasia.',
    },
    {
      question: 'Kenapa hasil Base64 lebih panjang dari teks aslinya?',
      answer:
        'Setiap 3 byte data menjadi 4 karakter Base64, jadi ukurannya bertambah sekitar 33%. Huruf beraksen dan emoji memakai 2–4 byte per karakter sehingga hasilnya bisa lebih panjang lagi.',
    },
    {
      question: 'Kenapa muncul pesan bukan Base64 yang sah?',
      answer:
        'Base64 hanya boleh berisi huruf A–Z, a–z, angka 0–9, tanda + dan /, serta tanda = di akhir. Pesan ini muncul jika ada karakter lain, jumlah karakternya tidak pas, atau teks terpotong saat disalin.',
    },
    {
      question: 'Bisakah tools ini men-decode gambar Base64?',
      answer:
        'Tools ini khusus teks. Jika Base64 berisi gambar atau file lain, akan muncul pesan bahwa isinya bukan teks UTF-8.',
    },
  ],
  related: ['url-encoder', 'password-generator', 'uuid-generator', 'character-counter'],
}

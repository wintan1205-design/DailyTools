import type { ToolPageContent } from '@/tools/types'

export const uuidContent: ToolPageContent = {
  slug: 'uuid-generator',
  seoTitle: 'UUID Generator v4 Online: Buat UUID Acak Satuan atau Banyak',
  seoDescription:
    'Buat UUID versi 4 acak hingga 50 sekaligus untuk database, API, atau aplikasi. Pilih huruf kapital atau tanpa tanda hubung, lalu salin semua dengan satu ketukan.',
  intro:
    'Buat UUID (Universally Unique Identifier) versi 4 untuk ID data, nama file, kunci database, atau pengujian aplikasi. Bisa satu atau hingga 50 sekaligus, dengan format huruf kecil, huruf kapital, atau tanpa tanda hubung.',
  howTo: [
    'Isi Jumlah UUID yang dibutuhkan, dari 1 sampai 50.',
    'Atur format: centang Huruf kapital jika perlu, dan matikan Sertakan tanda hubung untuk format 32 karakter.',
    'Tekan Buat UUID. Daftar UUID muncul di bagian Hasil, satu per baris.',
    'Ubah opsi format kapan saja; UUID yang sama langsung ditampilkan dengan format baru.',
    'Tekan Salin hasil untuk menyalin semua UUID sekaligus (dipisah baris baru).',
  ],
  examples: [
    {
      title: 'Format bawaan',
      description: 'Jumlah 1, huruf kecil, dengan tanda hubung (36 karakter).',
      rows: [
        { label: 'Pola', value: 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx', code: true },
        { label: 'Contoh hasil', value: '3f2b8c1e-9d4a-4b7e-a1c3-5e6f7a8b9c0d', strong: true, code: true },
      ],
    },
    {
      title: 'Huruf kapital tanpa tanda hubung',
      description: 'UUID yang sama dengan opsi Huruf kapital aktif dan tanda hubung dimatikan (32 karakter).',
      rows: [
        { label: 'Panjang', value: '32 karakter' },
        { label: 'Contoh hasil', value: '3F2B8C1E9D4A4B7EA1C35E6F7A8B9C0D', strong: true, code: true },
      ],
    },
  ],
  about: {
    title: 'Spesifikasi UUID versi 4',
    formula: [
      'Format: 8-4-4-4-12 digit heksadesimal (total 32 digit, 128 bit)',
      'Digit pertama kelompok ketiga selalu 4 (versi)',
      'Digit pertama kelompok keempat selalu 8, 9, a, atau b (varian RFC 9562 / RFC 4122)',
      '122 bit sisanya acak dari pengacak kriptografis',
    ],
    paragraphs: [
      'UUID versi 4 dibuat sepenuhnya dari angka acak. Tools ini memakai crypto.randomUUID bawaan browser, atau crypto.getRandomValues jika browser belum mendukungnya. Keduanya adalah pengacak kriptografis, bukan Math.random().',
      'Dengan 122 bit acak, ada sekitar 5,3 × 10^36 kemungkinan UUID. Peluang dua UUID sama sangat kecil sehingga UUID aman dipakai sebagai ID unik tanpa perlu server pusat.',
      'Opsi huruf kapital dan tanda hubung hanya mengubah tampilan. Nilai UUID-nya tetap sama, dan kebanyakan sistem menganggap huruf besar dan kecil pada UUID setara.',
      'UUID dibuat langsung di browser dan tidak dikirim ke server mana pun.',
    ],
  },
  faqs: [
    {
      question: 'Apakah UUID yang dibuat dijamin unik?',
      answer:
        'Secara teori tidak 100%, tetapi peluang bentrok sangat kecil: perlu membuat miliaran UUID setiap detik selama puluhan tahun untuk mendapat satu yang sama. Dalam praktik, UUID v4 dianggap unik.',
    },
    {
      question: 'Apa beda UUID dan GUID?',
      answer:
        'Pada dasarnya sama. GUID adalah sebutan Microsoft untuk UUID. GUID sering ditulis dengan huruf kapital, jadi aktifkan opsi Huruf kapital jika sistemmu memintanya.',
    },
    {
      question: 'Kapan memakai format tanpa tanda hubung?',
      answer:
        'Beberapa database atau nama file lebih nyaman dengan 32 karakter tanpa tanda hubung. Isinya sama persis, hanya tanda hubungnya yang dibuang.',
    },
    {
      question: 'Bisakah membuat lebih dari 50 UUID?',
      answer:
        'Sekali buat maksimal 50 agar tetap ringan di HP. Tekan Buat UUID lagi untuk mendapatkan 50 UUID baru berikutnya.',
    },
  ],
  related: ['password-generator', 'base64-converter', 'url-encoder', 'qr-code-generator'],
}

import type { ToolPageContent } from '@/tools/types'

export const passwordContent: ToolPageContent = {
  slug: 'password-generator',
  seoTitle: 'Password Generator: Buat Kata Sandi Acak yang Kuat dan Aman',
  seoDescription:
    'Buat password acak yang kuat 6–128 karakter dengan huruf besar, huruf kecil, angka, dan simbol. Dibuat di perangkatmu dengan pengacak kriptografis, tidak disimpan.',
  intro:
    'Buat kata sandi acak yang sulit ditebak untuk email, media sosial, atau akun bank. Atur panjang dan jenis karakternya, lalu salin password dengan satu ketukan. Password dibuat di perangkatmu dan tidak pernah dikirim ke server.',
  howTo: [
    'Atur Panjang password dengan menggeser slider atau mengetik angka 6 sampai 128. Disarankan minimal 12 karakter.',
    'Pilih jenis karakter: Huruf besar, Huruf kecil, Angka, dan Simbol. Semua aktif secara bawaan.',
    'Aktifkan Hindari karakter mirip jika password akan dibaca atau diketik ulang secara manual.',
    'Password baru langsung dibuat setiap kali pilihan diubah. Tekan Buat Password untuk mengacak ulang.',
    'Tekan Salin hasil untuk menyalin password, lalu simpan di aplikasi pengelola password.',
  ],
  examples: [
    {
      title: 'Password akun email (bawaan)',
      description: 'Panjang 16 karakter dengan huruf besar, huruf kecil, angka, dan simbol.',
      rows: [
        { label: 'Contoh hasil', value: 'q7#Rm2!vXe9$Lp4@', code: true },
        { label: 'Variasi karakter', value: '88 jenis' },
        { label: 'Kekuatan', value: 'Sangat Kuat (± 103 bit)', strong: true },
      ],
    },
    {
      title: 'PIN 6 angka',
      description: 'Hanya Angka yang dicentang dengan panjang 6 karakter.',
      rows: [
        { label: 'Contoh hasil', value: '582047' },
        { label: 'Kemungkinan kombinasi', value: '1.000.000' },
        { label: 'Kekuatan', value: 'Lemah (± 20 bit)', strong: true },
      ],
    },
  ],
  about: {
    title: 'Cara kerja dan keamanan password',
    formula: [
      'Pengacak: crypto.getRandomValues (Web Crypto API), bukan Math.random()',
      'Setiap jenis karakter yang dipilih dijamin muncul minimal 1 kali',
      'Entropi (bit) = panjang × log2(jumlah variasi karakter)',
      'Kekuatan: < 40 bit Lemah, 40–59 Sedang, 60–79 Kuat, ≥ 80 Sangat Kuat',
    ],
    paragraphs: [
      'Password dibuat dengan pengacak kriptografis bawaan browser, sama dengan yang dipakai untuk keamanan website. Setiap karakter dipilih dengan peluang yang sama persis, tanpa pola yang bisa ditebak.',
      'Agar setiap jenis karakter yang dicentang pasti ada, satu karakter diambil dari setiap jenis terlebih dahulu, sisanya dari gabungan semua jenis, lalu seluruh urutan diacak ulang.',
      'Entropi menunjukkan berapa banyak kemungkinan password yang harus dicoba penebak. Setiap tambahan 1 bit membuat kemungkinan menjadi dua kali lipat, jadi menambah panjang password adalah cara paling efektif membuatnya lebih kuat.',
      'Password tidak dikirim ke server, tidak disimpan di browser, dan tidak ikut tercatat di riwayat. Tombol Bagikan sengaja tidak disediakan agar password tidak terkirim lewat aplikasi lain tanpa sengaja.',
    ],
  },
  faqs: [
    {
      question: 'Apakah password yang dibuat di sini aman?',
      answer:
        'Ya. Password dibuat di perangkatmu dengan pengacak kriptografis dan tidak dikirim atau disimpan di mana pun. Setelah halaman ditutup, password hilang kecuali kamu menyalinnya.',
    },
    {
      question: 'Berapa panjang password yang disarankan?',
      answer:
        'Minimal 12 karakter dengan semua jenis karakter untuk akun penting seperti email dan bank. Panjang 16 karakter atau lebih lebih baik, apalagi jika disimpan di aplikasi pengelola password.',
    },
    {
      question: 'Apa gunanya opsi Hindari karakter mirip?',
      answer:
        'Opsi ini membuang 0 (nol), O (huruf o besar), 1 (satu), l (huruf L kecil), dan I (huruf i besar) yang sering tertukar saat dibaca. Berguna untuk password Wi-Fi atau password yang dicatat di kertas.',
    },
    {
      question: 'Kenapa sebaiknya tidak memakai password yang sama di banyak akun?',
      answer:
        'Jika satu website bocor, penjahat akan mencoba password yang sama di akun lain. Buat password berbeda untuk setiap akun dan simpan di aplikasi pengelola password agar tidak perlu dihafal.',
    },
  ],
  related: ['uuid-generator', 'base64-converter', 'qr-code-generator', 'character-counter'],
}

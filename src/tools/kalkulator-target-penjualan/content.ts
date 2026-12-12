import type { ToolPageContent } from '@/tools/types'

export const salesTargetContent: ToolPageContent = {
  slug: 'kalkulator-target-penjualan',
  seoTitle: 'Kalkulator Target Penjualan Online: Hitung Target Unit per Hari',
  seoDescription:
    'Hitung berapa produk yang harus terjual untuk mencapai target omzet, berapa unit per hari, dan rata-rata omzet harian dalam periode tertentu.',
  intro:
    'Masukkan target omzet, harga jual per produk, dan jumlah hari penjualan. Kalkulator ini menghitung berapa produk yang harus terjual secara total dan setiap hari agar targetmu tercapai.',
  howTo: [
    'Isi Target omzet, yaitu total pendapatan yang ingin kamu capai.',
    'Isi Harga jual per produk.',
    'Isi Jumlah hari penjualan dalam bilangan bulat, misalnya 30 untuk sebulan atau 26 jika libur setiap Minggu.',
    'Tekan Hitung. Jumlah produk yang harus terjual tampil besar, lengkap dengan target per hari dan omzet rata-rata harian.',
    'Tekan Salin hasil untuk mencatat target, atau Reset untuk mencoba angka lain.',
  ],
  examples: [
    {
      title: 'Target omzet Rp10 juta dalam 20 hari',
      description: 'Harga jual Rp100.000 per produk.',
      rows: [
        { label: 'Target unit (10.000.000 ÷ 100.000)', value: '100 unit', strong: true },
        { label: 'Target harian (100 ÷ 20)', value: '5 unit/hari' },
        { label: 'Omzet harian (10.000.000 ÷ 20)', value: 'Rp500.000/hari' },
        { label: 'Omzet jika target tercapai (100 × 100.000)', value: 'Rp10.000.000' },
      ],
    },
    {
      title: 'Hasil tidak bulat dibulatkan ke atas',
      description: 'Target omzet Rp10.000.000, harga jual Rp35.000, selama 30 hari.',
      rows: [
        { label: '10.000.000 ÷ 35.000 = 285,71, dibulatkan ke atas', value: '286 unit', strong: true },
        { label: '286 ÷ 30 = 9,53, dibulatkan ke atas', value: '10 unit/hari' },
        { label: 'Omzet harian (10.000.000 ÷ 30)', value: 'Rp333.333,33/hari' },
        { label: 'Omzet jika target tercapai (286 × 35.000)', value: 'Rp10.010.000' },
      ],
    },
  ],
  about: {
    title: 'Rumus target penjualan',
    formula: [
      'Target unit = Target omzet ÷ Harga jual (dibulatkan ke atas)',
      'Target unit harian = Target unit ÷ Jumlah hari (dibulatkan ke atas)',
      'Target omzet harian = Target omzet ÷ Jumlah hari',
      'Omzet jika target tercapai = Target unit × Harga jual',
    ],
    paragraphs: [
      'Target penjualan membantu mengubah angka omzet yang besar menjadi langkah harian yang jelas. Daripada memikirkan Rp10 juta sekaligus, kamu cukup fokus menjual 5 produk setiap hari.',
      'Jumlah produk selalu dibulatkan ke atas karena produk tidak bisa dijual setengah. Dengan begitu, omzet jika target unit tercapai tidak pernah kurang dari target omzetmu, paling banyak hanya sedikit melebihi.',
      'Target harian juga dibulatkan ke atas. Akibatnya, jika target harian dikalikan jumlah hari, hasilnya bisa sedikit lebih besar dari target total. Ini wajar dan memberi sedikit ruang cadangan.',
    ],
  },
  faqs: [
    {
      question: 'Kenapa jumlah produk dibulatkan ke atas?',
      answer:
        'Produk tidak bisa dijual dalam pecahan. Jika hitungannya 285,71 produk, menjual 285 produk belum mencapai target. Karena itu kalkulator membulatkan ke atas menjadi 286 produk.',
    },
    {
      question: 'Kenapa omzet jika target tercapai bisa lebih besar dari target omzet?',
      answer:
        'Karena jumlah produk dibulatkan ke atas. Contohnya, 286 produk × Rp35.000 = Rp10.010.000, sedikit di atas target Rp10.000.000. Selisih kecil ini memastikan target benar-benar tercapai.',
    },
    {
      question: 'Kenapa jumlah hari tidak boleh desimal?',
      answer:
        'Hari penjualan dihitung per hari penuh. Jika kamu buka setengah hari, tetap hitung sebagai satu hari penjualan. Jumlah hari minimal 1 dan maksimal 3650 hari.',
    },
    {
      question: 'Bagaimana jika saya menjual beberapa produk dengan harga berbeda?',
      answer:
        'Gunakan harga rata-rata per produk, atau hitung target untuk setiap produk secara terpisah lalu jumlahkan. Kalkulator ini memakai satu harga jual untuk semua produk.',
    },
    {
      question: 'Apakah target omzet sama dengan target keuntungan?',
      answer:
        'Tidak. Omzet adalah total uang masuk dari penjualan, belum dikurangi modal dan biaya. Untuk mengetahui jumlah penjualan minimal agar tidak rugi, gunakan Kalkulator BEP.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-bep', 'kalkulator-komisi', 'kalkulator-harga-jual', 'kalkulator-keuntungan'],
}

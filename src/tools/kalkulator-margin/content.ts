import type { ToolPageContent } from '@/tools/types'

export const marginContent: ToolPageContent = {
  slug: 'kalkulator-margin',
  seoTitle: 'Kalkulator Margin Online: Hitung Profit Margin & Markup',
  seoDescription:
    'Hitung profit margin dari harga jual dan modal, lengkap dengan keuntungan per produk dan markup. Ada penjelasan beda margin dan markup. Gratis, tanpa daftar.',
  intro:
    'Masukkan harga jual dan modal satu produk. Kalkulator ini menghitung keuntungan per produk, profit margin (persen dari harga jual), dan markup (persen dari modal) sebagai pembanding.',
  howTo: [
    'Isi Harga jual per produk, yaitu harga yang dibayar pembeli.',
    'Isi Modal per produk. Jika belum tahu, hitung dulu dengan Kalkulator HPP.',
    'Tekan Hitung. Profit margin tampil besar, diikuti keuntungan per produk dan markup.',
    'Baca kalimat penjelasan di bawah hasil untuk melihat arti angka margin dan markup tersebut.',
    'Tekan Salin hasil untuk menyimpan perhitungan, atau Reset untuk mencoba harga lain.',
  ],
  examples: [
    {
      title: 'Harga jual Rp150.000, modal Rp100.000',
      description: 'Contoh dasar untuk melihat beda margin dan markup dari angka yang sama.',
      rows: [
        { label: 'Keuntungan (150.000 − 100.000)', value: 'Rp50.000' },
        { label: 'Margin (50.000 ÷ 150.000 × 100)', value: '33,33%', strong: true },
        { label: 'Markup (50.000 ÷ 100.000 × 100)', value: '50%' },
      ],
    },
    {
      title: 'Kedai kopi',
      description: 'Segelas kopi susu dijual Rp20.000 dengan modal bahan dan gelas Rp8.000.',
      rows: [
        { label: 'Keuntungan (20.000 − 8.000)', value: 'Rp12.000' },
        { label: 'Margin (12.000 ÷ 20.000 × 100)', value: '60%', strong: true },
        { label: 'Markup (12.000 ÷ 8.000 × 100)', value: '150%' },
      ],
    },
    {
      title: 'Reseller fashion',
      description: 'Membeli dari supplier Rp75.000 dan menjual Rp100.000.',
      rows: [
        { label: 'Keuntungan (100.000 − 75.000)', value: 'Rp25.000' },
        { label: 'Margin (25.000 ÷ 100.000 × 100)', value: '25%', strong: true },
        { label: 'Markup (25.000 ÷ 75.000 × 100)', value: '33,33%' },
      ],
    },
    {
      title: 'Dijual di bawah modal',
      description: 'Produk dengan modal Rp100.000 terpaksa dijual Rp90.000.',
      rows: [
        { label: 'Rugi per produk (90.000 − 100.000)', value: '−Rp10.000' },
        { label: 'Margin (−10.000 ÷ 90.000 × 100)', value: '−11,11%', strong: true },
        { label: 'Markup (−10.000 ÷ 100.000 × 100)', value: '−10%' },
      ],
    },
  ],
  about: {
    title: 'Rumus margin dan markup, dan bedanya',
    formula: [
      'Keuntungan = Harga jual − Modal',
      'Profit margin = Keuntungan ÷ Harga jual × 100%',
      'Markup = Keuntungan ÷ Modal × 100%',
    ],
    paragraphs: [
      'Margin dan markup sama-sama berasal dari keuntungan yang sama. Bedanya hanya pembaginya. Margin membandingkan keuntungan dengan harga jual, sedangkan markup membandingkan keuntungan dengan modal.',
      'Cara mudah mengingatnya: margin menjawab "dari uang yang dibayar pembeli, berapa persen yang menjadi untungku?", sedangkan markup menjawab "aku menaikkan harga berapa persen dari modal?". Karena harga jual lebih besar dari modal saat untung, angka margin selalu lebih kecil daripada markup.',
      'Kesalahan yang sering terjadi: ingin margin 30% lalu menaikkan harga 30% dari modal. Modal Rp100.000 dinaikkan 30% menjadi Rp130.000 hanya menghasilkan margin 23,08%, bukan 30%. Margin juga tidak pernah bisa mencapai 100% selama modal lebih dari nol.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda profit margin dan markup?',
      answer:
        'Profit margin adalah keuntungan dibagi harga jual. Markup adalah keuntungan dibagi modal. Dengan harga jual Rp150.000 dan modal Rp100.000, keuntungannya Rp50.000, jadi margin 33,33% dan markup 50%.',
    },
    {
      question: 'Mana yang sebaiknya dipakai, margin atau markup?',
      answer:
        'Markup praktis untuk menentukan harga jual dari modal. Margin lebih cocok untuk menilai kesehatan usaha dan membandingkan dengan laporan keuangan, karena menunjukkan bagian dari setiap penjualan yang menjadi keuntungan. Yang penting, jangan tertukar saat menyebut angka.',
    },
    {
      question: 'Berapa profit margin yang bagus?',
      answer:
        'Tidak ada satu angka yang berlaku untuk semua usaha. Margin sangat bergantung pada jenis produk, persaingan, dan biaya lain di luar modal produk. Bandingkan dengan usaha sejenis dan pastikan margin cukup untuk menutup biaya operasional bulanan.',
    },
    {
      question: 'Kenapa margin dan markup bisa negatif?',
      answer:
        'Jika harga jual lebih rendah dari modal, keuntungannya negatif atau rugi. Akibatnya margin dan markup juga negatif. Contoh: modal Rp100.000 dijual Rp90.000 berarti rugi Rp10.000, margin −11,11%, dan markup −10%.',
    },
    {
      question: 'Kenapa harga jual dan modal tidak boleh Rp0?',
      answer:
        'Margin dihitung dengan membagi keuntungan dengan harga jual, dan markup dengan membagi keuntungan dengan modal. Angka tidak bisa dibagi dengan nol, jadi keduanya harus lebih dari Rp0.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-markup', 'kalkulator-keuntungan', 'kalkulator-harga-jual', 'kalkulator-hpp'],
}

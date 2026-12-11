import type { ToolPageContent } from '@/tools/types'

export const hppContent: ToolPageContent = {
  slug: 'kalkulator-hpp',
  seoTitle: 'Kalkulator HPP Online: Hitung Harga Pokok Produksi per Unit',
  seoDescription:
    'Hitung HPP (harga pokok produksi) per unit dari biaya bahan baku, tenaga kerja, dan operasional. Cocok untuk UMKM menentukan modal produk. Gratis, tanpa daftar.',
  intro:
    'Masukkan biaya bahan baku, tenaga kerja, dan operasional untuk satu kali produksi, lalu jumlah produk yang dihasilkan. Kalkulator ini menghitung modal (HPP) setiap produk beserta rincian biayanya.',
  howTo: [
    'Kumpulkan semua biaya untuk satu kali produksi, misalnya satu kali masak atau satu batch jahitan.',
    'Isi Biaya bahan baku, Biaya tenaga kerja, dan Biaya operasional. Titik ribuan muncul otomatis. Isi 0 untuk biaya yang memang tidak ada.',
    'Isi Jumlah produk yang dihasilkan dari biaya tersebut, misalnya 100 bungkus atau 40 potong.',
    'Tekan Hitung. HPP per unit tampil besar, lengkap dengan total biaya dan rincian biaya per unit.',
    'Tekan Salin hasil untuk menyimpan catatan HPP, atau Reset untuk menghitung produk lain.',
  ],
  examples: [
    {
      title: 'Keripik pisang 100 bungkus',
      description: 'Bahan baku Rp500.000, upah membantu Rp200.000, gas dan kemasan Rp100.000. Hasilnya 100 bungkus.',
      rows: [
        { label: 'Total biaya (500.000 + 200.000 + 100.000)', value: 'Rp800.000' },
        { label: 'HPP per bungkus (800.000 ÷ 100)', value: 'Rp8.000', strong: true },
      ],
    },
    {
      title: 'Kaos sablon 120 potong',
      description: 'Kaos polos dan tinta Rp1.200.000, upah penyablon Rp450.000, listrik dan plastik Rp150.000.',
      rows: [
        { label: 'Total biaya (1.200.000 + 450.000 + 150.000)', value: 'Rp1.800.000' },
        { label: 'HPP per kaos (1.800.000 ÷ 120)', value: 'Rp15.000', strong: true },
      ],
    },
    {
      title: 'Kue rumahan tanpa upah',
      description: 'Dibuat sendiri, jadi tenaga kerja diisi 0. Bahan Rp250.000, gas dan kotak Rp50.000, jadi 40 kotak.',
      rows: [
        { label: 'Total biaya (250.000 + 0 + 50.000)', value: 'Rp300.000' },
        { label: 'HPP per kotak (300.000 ÷ 40)', value: 'Rp7.500', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung HPP',
    formula: [
      'Total biaya produksi = Bahan baku + Tenaga kerja + Biaya operasional',
      'HPP per unit = Total biaya produksi ÷ Jumlah produk',
    ],
    paragraphs: [
      'HPP (harga pokok produksi) adalah modal yang kamu keluarkan untuk membuat satu produk. Angka ini menjadi batas bawah harga jual: jika produk dijual di bawah HPP, setiap penjualan justru membuat rugi.',
      'Bahan baku adalah semua bahan yang menjadi bagian produk, seperti tepung, kain, atau kemasan utama. Tenaga kerja adalah upah orang yang membuat produk. Biaya operasional adalah biaya pendukung produksi seperti gas, listrik, air, sewa tempat, dan penyusutan alat.',
      'Kalkulator ini memakai cara sederhana yang umum dipakai UMKM: semua biaya satu kali produksi dibagi rata ke setiap produk. Hasil dibulatkan sampai 2 angka di belakang koma. Untuk laporan keuangan resmi, aturan akuntansi bisa memakai rincian yang lebih lengkap.',
    ],
  },
  faqs: [
    {
      question: 'Apa itu HPP dan kenapa penting untuk UMKM?',
      answer:
        'HPP adalah total modal untuk membuat satu produk. Dengan tahu HPP, kamu bisa menentukan harga jual yang tetap untung, membandingkan harga dengan pesaing, dan tahu biaya mana yang paling besar sehingga bisa dihemat.',
    },
    {
      question: 'Apakah tenaga kerja sendiri perlu dihitung?',
      answer:
        'Sebaiknya iya. Walaupun kamu tidak membayar diri sendiri, waktu dan tenagamu tetap bernilai. Masukkan upah yang wajar agar HPP tidak terlihat lebih murah dari kenyataan. Jika memang ingin melihat modal uang saja, isi 0.',
    },
    {
      question: 'Biaya apa saja yang termasuk biaya operasional?',
      answer:
        'Biaya yang mendukung produksi tetapi tidak menjadi bagian produk, misalnya gas, listrik, air, sewa dapur atau tempat usaha, dan perawatan alat. Untuk biaya bulanan seperti sewa, bagi dulu sesuai porsi produksi yang sedang dihitung.',
    },
    {
      question: 'Bagaimana jika bahan baku dipakai untuk beberapa kali produksi?',
      answer:
        'Hitung hanya bagian bahan yang terpakai. Misalnya satu karung tepung Rp300.000 cukup untuk 3 kali produksi, maka masukkan Rp100.000 untuk satu kali produksi, bersama jumlah produk dari produksi itu.',
    },
    {
      question: 'Apa beda HPP dengan harga jual?',
      answer:
        'HPP adalah modal per produk, sedangkan harga jual adalah HPP ditambah keuntungan yang kamu inginkan. Contoh: HPP Rp8.000 dan kamu ingin untung Rp4.000, maka harga jualnya Rp12.000.',
    },
    {
      question: 'Kenapa jumlah produk harus bilangan bulat?',
      answer:
        'HPP dihitung per produk jadi, sehingga jumlahnya dihitung dalam satuan utuh seperti bungkus, potong, atau porsi. Jumlah produk juga minimal 1 karena biaya tidak bisa dibagi dengan nol.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-harga-jual', 'kalkulator-keuntungan', 'kalkulator-margin', 'kalkulator-bep'],
}

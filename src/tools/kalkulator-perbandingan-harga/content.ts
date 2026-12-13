import type { ToolPageContent } from '@/tools/types'

export const priceComparisonContent: ToolPageContent = {
  slug: 'kalkulator-perbandingan-harga',
  seoTitle: 'Kalkulator Perbandingan Harga: Cek Harga per Satuan yang Lebih Hemat',
  seoDescription:
    'Bandingkan harga per gram, per ml, atau per pcs dari dua produk atau kemasan. Langsung tahu mana yang lebih hemat, selisihnya, dan hemat berapa persen.',
  intro:
    'Masukkan harga dan isi dari dua produk atau kemasan, misalnya kemasan kecil dan kemasan besar. Kalkulator ini menghitung harga per satuan masing-masing dan menunjukkan mana yang lebih hemat.',
  howTo: [
    'Pilih satuan ukuran, misalnya gram atau ml. Satuan ini berlaku untuk kedua produk.',
    'Isi harga dan isi Produk A. Isi boleh desimal dengan koma, misalnya 0,5 atau 1,5.',
    'Isi harga dan isi Produk B dengan satuan yang sama. Jika satu dalam kg dan satu dalam gram, ubah dulu ke satuan yang sama (1 kg = 1.000 gram).',
    'Tekan Hitung. Kesimpulan produk yang lebih hemat tampil besar, diikuti harga per satuan, selisih, dan persentase hematnya.',
    'Tekan Salin hasil atau Bagikan untuk mengirim hasilnya, atau Reset untuk membandingkan produk lain.',
  ],
  examples: [
    {
      title: 'Kemasan kecil vs kemasan besar',
      description: 'Produk A Rp10.000 isi 200 gram, Produk B Rp20.000 isi 500 gram.',
      rows: [
        { label: 'Harga satuan A (10.000 ÷ 200)', value: 'Rp50 per gram' },
        { label: 'Harga satuan B (20.000 ÷ 500)', value: 'Rp40 per gram' },
        { label: 'Selisih (50 − 40)', value: 'Rp10 per gram' },
        { label: 'Lebih hemat ((50 − 40) ÷ 50 × 100)', value: 'Produk B, 20%', strong: true },
      ],
    },
    {
      title: 'Minuman 1,5 liter vs 600 ml',
      description: 'Produk A Rp7.000 isi 1.500 ml, Produk B Rp3.500 isi 600 ml.',
      rows: [
        { label: 'Harga satuan A (7.000 ÷ 1.500)', value: 'Rp4,67 per ml' },
        { label: 'Harga satuan B (3.500 ÷ 600)', value: 'Rp5,83 per ml' },
        { label: 'Lebih hemat', value: 'Produk A, 20%', strong: true },
      ],
    },
    {
      title: 'Harga per satuan sama',
      description: 'Produk A Rp12.000 isi 10 pcs, Produk B Rp30.000 isi 25 pcs.',
      rows: [
        { label: 'Harga satuan A (12.000 ÷ 10)', value: 'Rp1.200 per pcs' },
        { label: 'Harga satuan B (30.000 ÷ 25)', value: 'Rp1.200 per pcs' },
        { label: 'Kesimpulan', value: 'Sama hemat', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus membandingkan harga per satuan',
    formula: [
      'Harga satuan = Harga ÷ Isi',
      'Selisih = |Harga satuan A − Harga satuan B|',
      'Lebih hemat (%) = Selisih ÷ Harga satuan yang lebih mahal × 100',
    ],
    paragraphs: [
      'Harga yang lebih murah belum tentu lebih hemat. Yang perlu dibandingkan adalah harga per satuan, yaitu berapa rupiah yang kamu bayar untuk setiap gram, ml, atau pcs.',
      'Kedua produk wajib memakai satuan yang sama. Membandingkan 1 kg dengan 500 gram tanpa mengubah satuan akan memberi hasil yang salah. Ubah dulu ke satuan yang sama, misalnya 1 kg menjadi 1.000 gram.',
      'Harga per satuan bisa berupa angka desimal kecil, misalnya Rp4,67 per ml. Angka di bawah Rp1 ditampilkan dengan beberapa angka di belakang koma agar tetap terbaca.',
      'Untuk isi, koma dibaca sebagai desimal (1,5 = satu setengah) dan titik dengan tiga angka dibaca sebagai ribuan (1.500 = seribu lima ratus).',
    ],
  },
  faqs: [
    {
      question: 'Kenapa kemasan besar belum tentu lebih hemat?',
      answer:
        'Kadang kemasan kecil sedang promo sehingga harga per satuannya lebih murah. Selain itu, kemasan besar hanya hemat jika isinya benar-benar terpakai sebelum kedaluwarsa.',
    },
    {
      question: 'Bagaimana jika satuan kedua produk berbeda, misalnya kg dan gram?',
      answer:
        'Ubah dulu ke satuan yang sama sebelum mengisi. Contohnya 1 kg = 1.000 gram dan 1 liter = 1.000 ml. Setelah itu isi kedua produk dalam gram atau ml.',
    },
    {
      question: 'Apakah isi produk boleh desimal?',
      answer:
        'Boleh. Gunakan koma untuk desimal, misalnya 0,5 atau 1,5, sampai 6 angka di belakang koma. Isi bisa lebih dari 0 sampai 1.000.000. Harga per satuan dibatasi sampai Rp1 triliun agar hasilnya tetap akurat.',
    },
    {
      question: 'Apa arti persentase lebih hemat?',
      answer:
        'Persentase ini menunjukkan berapa persen harga per satuan produk yang lebih murah dibanding produk yang lebih mahal. Contohnya Rp40 dibanding Rp50 per gram berarti 20% lebih hemat.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun.',
    },
  ],
  related: ['kalkulator-diskon', 'kalkulator-persentase', 'kalkulator-kenaikan-harga', 'split-bill'],
}

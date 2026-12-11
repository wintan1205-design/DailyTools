import type { ToolPageContent } from '@/tools/types'

export const markupContent: ToolPageContent = {
  slug: 'kalkulator-markup',
  seoTitle: 'Kalkulator Markup Online: Tentukan Harga Jual dari Modal',
  seoDescription:
    'Tentukan harga jual dari modal dan persen markup. Lihat keuntungan per produk dan profit margin-nya, plus penjelasan kenapa markup 50% bukan margin 50%.',
  intro:
    'Masukkan modal satu produk dan berapa persen kamu ingin menaikkan harganya. Kalkulator ini menghitung harga jual yang disarankan, keuntungan per produk, dan profit margin dari harga tersebut.',
  howTo: [
    'Isi Modal per produk. Jika belum tahu, hitung dulu dengan Kalkulator HPP.',
    'Isi Markup yang diinginkan, atau ketuk pilihan cepat seperti 30% atau 50%.',
    'Tekan Hitung. Harga jual yang disarankan tampil besar di bagian hasil.',
    'Perhatikan baris Profit margin: angkanya selalu lebih kecil dari markup saat kamu untung.',
    'Tekan Salin hasil untuk mencatat harga, atau Reset untuk menghitung produk lain.',
  ],
  examples: [
    {
      title: 'Markup 50%',
      description: 'Produk dengan modal Rp100.000 ingin dinaikkan 50%.',
      rows: [
        { label: 'Keuntungan (100.000 × 50 ÷ 100)', value: 'Rp50.000' },
        { label: 'Harga jual (100.000 + 50.000)', value: 'Rp150.000', strong: true },
        { label: 'Profit margin (50.000 ÷ 150.000 × 100)', value: '33,33%' },
      ],
    },
    {
      title: 'Markup 100% untuk minuman',
      description: 'Modal segelas es teh Rp4.000, ingin dijual dua kali lipat.',
      rows: [
        { label: 'Keuntungan (4.000 × 100 ÷ 100)', value: 'Rp4.000' },
        { label: 'Harga jual (4.000 + 4.000)', value: 'Rp8.000', strong: true },
        { label: 'Profit margin (4.000 ÷ 8.000 × 100)', value: '50%' },
      ],
    },
    {
      title: 'Markup 30% untuk reseller',
      description: 'Barang dari supplier Rp75.000 dijual dengan markup 30%.',
      rows: [
        { label: 'Keuntungan (75.000 × 30 ÷ 100)', value: 'Rp22.500' },
        { label: 'Harga jual (75.000 + 22.500)', value: 'Rp97.500', strong: true },
        { label: 'Profit margin (22.500 ÷ 97.500 × 100)', value: '23,08%' },
      ],
    },
  ],
  about: {
    title: 'Rumus markup dan kenapa markup bukan margin',
    formula: [
      'Keuntungan = Modal × Markup ÷ 100',
      'Harga jual = Modal + Keuntungan',
      'Profit margin = Keuntungan ÷ Harga jual × 100%',
    ],
    paragraphs: [
      'Markup adalah persen kenaikan harga yang dihitung dari modal. Ini cara paling mudah menentukan harga jual: ambil modal, tambahkan sekian persen, dan hasilnya adalah harga jual.',
      'Markup dan margin sering tertukar. Markup dibandingkan dengan modal, sedangkan margin dibandingkan dengan harga jual. Modal Rp100.000 dengan markup 50% dijual Rp150.000. Untungnya Rp50.000, dan Rp50.000 itu hanya 33,33% dari harga jual. Jadi markup 50% sama dengan margin 33,33%, bukan margin 50%.',
      'Jika targetmu adalah margin tertentu, misalnya margin 50%, kamu butuh markup 100%. Keuntungan dibulatkan sampai sen, dan persentase dibulatkan sampai 2 angka di belakang koma.',
    ],
  },
  faqs: [
    {
      question: 'Apakah markup 50% sama dengan margin 50%?',
      answer:
        'Tidak. Markup 50% dari modal Rp100.000 menghasilkan harga jual Rp150.000 dan margin 33,33%. Untuk mendapat margin 50%, markup-nya harus 100%, yaitu harga jual Rp200.000.',
    },
    {
      question: 'Berapa markup yang sebaiknya saya pakai?',
      answer:
        'Tidak ada angka yang berlaku untuk semua usaha. Pertimbangkan harga pesaing, biaya lain di luar modal produk seperti sewa dan gaji, serta berapa banyak produk yang bisa terjual. Pastikan keuntungan per produk cukup untuk menutup biaya bulanan.',
    },
    {
      question: 'Apakah markup boleh lebih dari 100%?',
      answer:
        'Boleh. Markup 100% berarti harga jual dua kali modal, dan markup 200% berarti tiga kali modal. Kalkulator ini menerima markup sampai 10.000%.',
    },
    {
      question: 'Kenapa markup tidak boleh negatif?',
      answer:
        'Markup negatif berarti harga jual di bawah modal, sehingga setiap penjualan rugi. Untuk menghitung kondisi rugi dari harga yang sudah ada, gunakan Kalkulator Keuntungan atau Kalkulator Margin.',
    },
    {
      question: 'Apa yang dimaksud modal di kalkulator ini?',
      answer:
        'Modal adalah semua biaya untuk satu produk sampai siap dijual, misalnya harga beli, ongkos kirim, dan kemasan. Bagi pembuat produk, modal sama dengan HPP per unit. Modal harus lebih dari Rp0.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-margin', 'kalkulator-harga-jual', 'kalkulator-hpp', 'kalkulator-keuntungan'],
}

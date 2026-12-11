import type { ToolPageContent } from '@/tools/types'

export const profitContent: ToolPageContent = {
  slug: 'kalkulator-keuntungan',
  seoTitle: 'Kalkulator Keuntungan Online: Hitung Untung, Rugi & Persennya',
  seoDescription:
    'Hitung keuntungan atau kerugian dari modal dan pendapatan, lengkap dengan persentase untung atau rugi terhadap modal. Cocok untuk jualan dan UMKM. Gratis.',
  intro:
    'Masukkan modal dan pendapatan dari penjualanmu. Kalkulator ini langsung menunjukkan apakah kamu untung, impas, atau rugi, berapa rupiahnya, dan berapa persen dari modal.',
  howTo: [
    'Isi Modal atau total biaya: semua uang yang kamu keluarkan, misalnya harga beli barang, ongkos kirim, dan kemasan.',
    'Isi Harga jual atau total pendapatan: semua uang yang kamu terima dari penjualan tersebut.',
    'Tekan Hitung. Hasil utama menunjukkan jumlah keuntungan atau kerugian dalam Rupiah.',
    'Lihat status (Untung, Impas, atau Rugi) dan persentasenya terhadap modal di bawah hasil utama.',
    'Tekan Salin hasil untuk mencatatnya, atau Reset untuk menghitung penjualan lain.',
  ],
  examples: [
    {
      title: 'Jual ulang barang',
      description: 'Membeli barang Rp100.000 lalu menjualnya Rp150.000.',
      rows: [
        { label: 'Keuntungan (150.000 − 100.000)', value: 'Rp50.000' },
        { label: 'Persentase (50.000 ÷ 100.000 × 100)', value: '50%', strong: true },
      ],
    },
    {
      title: 'Jualan di bazar',
      description: 'Total modal dagangan dan sewa stan Rp2.500.000, total penjualan selama bazar Rp3.400.000.',
      rows: [
        { label: 'Keuntungan (3.400.000 − 2.500.000)', value: 'Rp900.000' },
        { label: 'Persentase (900.000 ÷ 2.500.000 × 100)', value: '36%', strong: true },
      ],
    },
    {
      title: 'Kondisi rugi',
      description: 'Modal stok Rp1.200.000, tetapi barang hanya laku Rp1.050.000 karena dijual obral.',
      rows: [
        { label: 'Kerugian (1.050.000 − 1.200.000)', value: 'Rp150.000' },
        { label: 'Persentase kerugian (150.000 ÷ 1.200.000 × 100)', value: '12,5%', strong: true },
      ],
    },
    {
      title: 'Kondisi impas',
      description: 'Modal Rp500.000 dan pendapatan juga Rp500.000.',
      rows: [
        { label: 'Keuntungan (500.000 − 500.000)', value: 'Rp0' },
        { label: 'Status', value: 'Impas', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung keuntungan',
    formula: ['Keuntungan = Pendapatan − Modal', 'Persentase keuntungan = Keuntungan ÷ Modal × 100%'],
    paragraphs: [
      'Keuntungan adalah selisih antara uang yang kamu terima dan uang yang kamu keluarkan. Jika hasilnya positif, kamu untung. Jika nol, kamu impas atau balik modal. Jika negatif, kamu rugi sebesar selisih tersebut.',
      'Persentase keuntungan di kalkulator ini dihitung terhadap modal, sehingga menjawab pertanyaan: setiap Rp100 modal menghasilkan untung berapa rupiah? Untung Rp50.000 dari modal Rp100.000 berarti 50%. Karena dibagi dengan modal, modal harus lebih dari Rp0.',
      'Jika kamu ingin melihat keuntungan sebagai persen dari harga jual, itu disebut profit margin. Gunakan Kalkulator Margin untuk menghitungnya. Persentase dibulatkan sampai 2 angka di belakang koma.',
    ],
  },
  faqs: [
    {
      question: 'Apa bedanya keuntungan dan pendapatan?',
      answer:
        'Pendapatan (omzet) adalah semua uang yang masuk dari penjualan. Keuntungan adalah pendapatan setelah dikurangi semua modal dan biaya. Omzet Rp3 juta dengan modal Rp2,5 juta hanya menghasilkan keuntungan Rp500.000.',
    },
    {
      question: 'Biaya apa saja yang perlu dimasukkan ke modal?',
      answer:
        'Masukkan semua biaya yang dikeluarkan untuk penjualan itu: harga beli atau biaya produksi barang, ongkos kirim, kemasan, biaya admin marketplace, dan biaya promosi. Semakin lengkap, semakin akurat keuntungan yang kamu lihat.',
    },
    {
      question: 'Bagaimana jika pendapatan lebih kecil dari modal?',
      answer:
        'Kalkulator akan menampilkan hasil sebagai kerugian, bukan keuntungan minus. Contoh: modal Rp100.000 dan pendapatan Rp80.000 berarti rugi Rp20.000, atau 20% dari modal.',
    },
    {
      question: 'Kenapa modal tidak boleh Rp0?',
      answer:
        'Persentase keuntungan dihitung dengan membagi keuntungan dengan modal. Angka apa pun tidak bisa dibagi dengan nol, jadi modal harus lebih dari Rp0.',
    },
    {
      question: 'Apakah persentase keuntungan sama dengan markup?',
      answer:
        'Ya, keduanya sama-sama dihitung terhadap modal. Yang berbeda adalah profit margin, yang dihitung terhadap harga jual. Untung Rp50.000 dari modal Rp100.000 dan harga jual Rp150.000 berarti persentase keuntungan 50%, tetapi margin 33,33%.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-margin', 'kalkulator-hpp', 'kalkulator-markup', 'kalkulator-bep'],
}

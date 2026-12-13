import type { ToolPageContent } from '@/tools/types'

export const interestContent: ToolPageContent = {
  slug: 'kalkulator-bunga',
  seoTitle: 'Kalkulator Bunga Online: Hitung Bunga Tunggal dan Bunga Majemuk',
  seoDescription:
    'Hitung nominal bunga, nilai akhir, dan persentase pertumbuhan modal dengan bunga tunggal atau bunga majemuk bulanan maupun tahunan. Cepat dan gratis.',
  intro:
    'Masukkan modal pokok, suku bunga per tahun, dan jangka waktu, lalu pilih bunga tunggal atau majemuk. Kalkulator ini menghitung berapa bunga yang kamu dapat dan berapa nilai akhir uangmu.',
  howTo: [
    'Isi Modal pokok, yaitu jumlah uang awal.',
    'Isi Suku bunga per tahun (% p.a.).',
    'Isi Jangka waktu dalam bilangan bulat, lalu pilih satuan Tahun atau Bulan.',
    'Pilih Jenis bunga. Jika memilih Bunga Majemuk, pilih juga frekuensi pemajemukan: Bulanan atau Tahunan.',
    'Tekan Hitung. Nominal bunga tampil besar, diikuti total nilai akhir dan persentase pertumbuhan. Tekan Salin hasil atau Bagikan untuk mengirimnya.',
  ],
  examples: [
    {
      title: 'Bunga Tunggal',
      description: 'Modal Rp10.000.000 dengan bunga 6% per tahun selama 2 tahun.',
      rows: [
        { label: 'Nominal bunga (10.000.000 × 6% × 2)', value: 'Rp1.200.000', strong: true },
        { label: 'Total nilai akhir', value: 'Rp11.200.000' },
        { label: 'Pertumbuhan', value: '12%' },
      ],
    },
    {
      title: 'Bunga Majemuk Tahunan',
      description: 'Modal dan bunga yang sama, tetapi bunga tahun pertama ikut berbunga di tahun kedua.',
      rows: [
        { label: 'Total nilai akhir (10.000.000 × 1,06²)', value: 'Rp11.236.000' },
        { label: 'Nominal bunga', value: 'Rp1.236.000', strong: true },
        { label: 'Pertumbuhan', value: '12,36%' },
      ],
    },
    {
      title: 'Bunga Majemuk Bulanan',
      description: 'Modal Rp10.000.000, bunga 6% per tahun (0,5% per bulan), dimajemukkan setiap bulan selama 2 tahun (24 kali).',
      rows: [
        { label: 'Total nilai akhir (10.000.000 × 1,005²⁴)', value: 'Rp11.271.597,76' },
        { label: 'Nominal bunga', value: 'Rp1.271.597,76', strong: true },
        { label: 'Pertumbuhan', value: '12,72%' },
      ],
    },
  ],
  about: {
    title: 'Rumus bunga tunggal dan bunga majemuk',
    formula: [
      't = jangka waktu dalam tahun (Bulan ÷ 12)',
      'Tunggal: Bunga = Modal × (Bunga tahunan ÷ 100) × t',
      'Majemuk: Nilai akhir = Modal × (1 + (Bunga tahunan ÷ 100) ÷ m)^(m × t)',
      'm = 12 untuk pemajemukan bulanan, m = 1 untuk tahunan',
      'Majemuk: Bunga = Nilai akhir − Modal',
    ],
    paragraphs: [
      'Bunga Tunggal hanya dihitung dari modal awal. Besarnya sama setiap tahun, jadi total bunga naik lurus seiring waktu.',
      'Bunga Majemuk dihitung dari modal awal ditambah bunga yang sudah terkumpul di periode sebelumnya. Karena bunga ikut berbunga, pertumbuhannya makin cepat dari waktu ke waktu. Semakin sering dimajemukkan (bulanan dibanding tahunan), hasilnya sedikit lebih besar.',
      'Periode perhitungan: jangka waktu selalu diubah ke tahun (t), misalnya 18 bulan = 1,5 tahun. Pada bunga majemuk bulanan, bunga per periode adalah bunga tahunan ÷ 12 dan jumlah periodenya 12 × t (sama dengan jumlah bulan). Pada majemuk tahunan, bunga per periode adalah bunga tahunan penuh dan jumlah periodenya t.',
      'Persentase pertumbuhan menunjukkan kenaikan total dari modal awal, yaitu nominal bunga dibagi modal dikali 100%. Hasil kalkulator belum dipotong pajak atau biaya dan menganggap suku bunga tetap selama jangka waktu.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda bunga tunggal dan bunga majemuk?',
      answer:
        'Bunga tunggal hanya dihitung dari modal awal. Bunga majemuk dihitung dari modal awal ditambah bunga yang sudah terkumpul, sehingga bunga ikut berbunga dan hasilnya lebih besar untuk jangka panjang.',
    },
    {
      question: 'Kapan memilih pemajemukan bulanan atau tahunan?',
      answer:
        'Ikuti ketentuan produknya. Misalnya, jika bunga ditambahkan ke saldo setiap bulan, pilih Bulanan. Jika bunga baru ditambahkan setahun sekali, pilih Tahunan.',
    },
    {
      question: 'Bagaimana jika jangka waktu dalam bulan tapi pemajemukannya tahunan?',
      answer:
        'Kalkulator tetap memakai rumus yang sama dengan t = bulan ÷ 12. Contohnya 18 bulan dihitung sebagai 1,5 tahun. Di produk nyata, bunga tahunan biasanya baru dibayarkan setelah satu tahun penuh, jadi hasilnya bisa sedikit berbeda.',
    },
    {
      question: 'Apakah hasilnya sudah termasuk pajak?',
      answer:
        'Belum. Kalkulator ini menghitung bunga kotor. Pajak atau biaya lain tergantung produk dan aturan yang berlaku, jadi periksa ketentuan dari bank atau penyedia produknya.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-tabungan', 'kalkulator-cicilan', 'kalkulator-persentase', 'kalkulator-kenaikan-harga'],
}

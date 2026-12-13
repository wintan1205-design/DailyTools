import type { ToolPageContent } from '@/tools/types'

export const savingsContent: ToolPageContent = {
  slug: 'kalkulator-tabungan',
  seoTitle: 'Kalkulator Tabungan Online: Proyeksi Saldo Akhir dengan Setoran Rutin dan Bunga',
  seoDescription:
    'Hitung perkiraan saldo akhir tabungan dari saldo awal, setoran rutin bulanan, dan estimasi bunga per tahun. Lihat total setoran dan total bunganya.',
  intro:
    'Masukkan saldo awal, setoran rutin per bulan, estimasi bunga per tahun, dan berapa lama kamu akan menabung. Kalkulator ini memperkirakan saldo akhir, total uang yang kamu setor, dan bunga yang kamu dapat.',
  howTo: [
    'Isi Saldo awal, yaitu uang yang sudah ada di tabungan. Isi 0 jika baru mulai.',
    'Isi Setoran rutin per bulan. Isi 0 jika tidak menambah setoran.',
    'Isi Estimasi bunga per tahun (% p.a.) sesuai produk tabungan atau deposito yang kamu pakai. Isi 0 jika tanpa bunga.',
    'Isi Jangka waktu dalam bilangan bulat, lalu pilih satuan Bulan atau Tahun.',
    'Tekan Hitung. Estimasi saldo akhir tampil besar, diikuti total setoran dan total bunga. Tekan Salin hasil atau Bagikan untuk menyimpannya.',
  ],
  examples: [
    {
      title: 'Saldo awal + setoran rutin, bunga 6%',
      description: 'Saldo awal Rp10.000.000, setoran Rp1.000.000 setiap bulan, bunga 6% per tahun, selama 1 tahun (12 bulan).',
      rows: [
        { label: 'Total uang disetor (10.000.000 + 1.000.000 × 12)', value: 'Rp22.000.000' },
        { label: 'Total bunga diperoleh', value: 'Rp952.340,49' },
        { label: 'Estimasi saldo akhir', value: 'Rp22.952.340,49', strong: true },
      ],
    },
    {
      title: 'Hanya setoran rutin, bunga 4%',
      description: 'Mulai dari nol, menabung Rp500.000 setiap bulan dengan bunga 4% per tahun selama 5 tahun (60 bulan).',
      rows: [
        { label: 'Total uang disetor (500.000 × 60)', value: 'Rp30.000.000' },
        { label: 'Total bunga diperoleh', value: 'Rp3.149.489,09' },
        { label: 'Estimasi saldo akhir', value: 'Rp33.149.489,09', strong: true },
      ],
    },
    {
      title: 'Tanpa bunga (0%)',
      description: 'Menabung Rp500.000 per bulan di celengan atau rekening tanpa bunga selama 24 bulan.',
      rows: [
        { label: 'Total uang disetor (500.000 × 24)', value: 'Rp12.000.000' },
        { label: 'Total bunga diperoleh', value: 'Rp0' },
        { label: 'Estimasi saldo akhir', value: 'Rp12.000.000', strong: true },
      ],
    },
  ],
  about: {
    title: 'Rumus proyeksi tabungan',
    formula: [
      'n = jumlah bulan (Tahun × 12)',
      'r = (Bunga tahunan ÷ 100) ÷ 12',
      'Saldo akhir = Saldo awal × (1 + r)^n + Setoran × ((1 + r)^n − 1) ÷ r',
      'Jika bunga 0%: Saldo akhir = Saldo awal + Setoran × n',
      'Total disetor = Saldo awal + Setoran × n',
      'Total bunga = Saldo akhir − Total disetor',
    ],
    paragraphs: [
      'Kalkulator ini memakai bunga majemuk bulanan: bunga setiap bulan ditambahkan ke saldo, lalu ikut berbunga di bulan berikutnya. Setoran rutin dianggap masuk di akhir setiap bulan, jadi setoran bulan terakhir belum sempat berbunga.',
      'Bagian pertama rumus menghitung pertumbuhan saldo awal, sedangkan bagian kedua menghitung kumpulan setoran rutin beserta bunganya. Keduanya dijumlahkan menjadi estimasi saldo akhir.',
      'Hasil ini belum dipotong pajak bunga tabungan maupun biaya administrasi bank, dan menganggap suku bunga tetap selama jangka waktu. Bunga nyata bisa berubah, jadi anggap hasilnya sebagai perkiraan untuk perencanaan.',
    ],
  },
  faqs: [
    {
      question: 'Apakah hasilnya sudah dipotong pajak dan biaya admin?',
      answer:
        'Belum. Kalkulator ini menghitung bunga kotor. Pajak bunga dan biaya admin bisa berbeda di setiap bank dan produk, jadi saldo nyata kemungkinan sedikit lebih kecil.',
    },
    {
      question: 'Kenapa setoran dianggap di akhir bulan?',
      answer:
        'Ini asumsi umum dalam perhitungan tabungan berkala. Jika kamu menyetor di awal bulan, saldo nyatamu akan sedikit lebih besar karena setoran sempat berbunga satu bulan lebih lama.',
    },
    {
      question: 'Berapa bunga yang harus saya isi?',
      answer:
        'Isi bunga sesuai produk yang kamu pakai, misalnya yang tertulis di situs resmi bank atau deposito. Tabungan biasa umumnya berbunga kecil, jadi angka ini sebaiknya diperiksa sendiri.',
    },
    {
      question: 'Bolehkah saldo awal atau setoran diisi 0?',
      answer:
        'Boleh, tetapi tidak keduanya. Isi saldo awal 0 jika baru mulai menabung, atau setoran 0 jika hanya ingin melihat pertumbuhan uang yang sudah ada.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-bunga', 'kalkulator-cicilan', 'kalkulator-persentase', 'split-bill'],
}

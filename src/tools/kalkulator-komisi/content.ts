import type { ToolPageContent } from '@/tools/types'

export const commissionContent: ToolPageContent = {
  slug: 'kalkulator-komisi',
  seoTitle: 'Kalkulator Komisi Online: Hitung Komisi Penjualan dan Sisa Bersih',
  seoDescription:
    'Hitung nominal komisi penjualan dari nilai transaksi dan persen komisi, sekaligus sisa penjualan bersih setelah komisi. Cocok untuk sales dan agen.',
  intro:
    'Masukkan total nilai transaksi dan persentase komisi. Kalkulator ini menghitung berapa komisi yang dibayarkan dan berapa sisa nilai penjualan setelah dipotong komisi.',
  howTo: [
    'Isi Total nilai transaksi atau penjualan dalam Rupiah.',
    'Isi Persentase komisi, atau ketuk pilihan cepat seperti 2,5% atau 5%. Komisi boleh 0% sampai 100%.',
    'Tekan Hitung. Nominal komisi tampil besar, diikuti sisa penjualan setelah komisi.',
    'Tekan Salin hasil atau Bagikan untuk mengirim rinciannya, atau Reset untuk menghitung transaksi lain.',
  ],
  examples: [
    {
      title: 'Komisi sales 5%',
      description: 'Seorang sales berhasil menjual barang senilai Rp10.000.000 dengan komisi 5%.',
      rows: [
        { label: 'Komisi (10.000.000 × 5 ÷ 100)', value: 'Rp500.000', strong: true },
        { label: 'Sisa penjualan (10.000.000 − 500.000)', value: 'Rp9.500.000' },
      ],
    },
    {
      title: 'Komisi agen properti 2,5%',
      description: 'Rumah terjual seharga Rp1.500.000.000 dengan komisi agen 2,5%.',
      rows: [
        { label: 'Komisi (1.500.000.000 × 2,5 ÷ 100)', value: 'Rp37.500.000', strong: true },
        { label: 'Sisa penjualan (1.500.000.000 − 37.500.000)', value: 'Rp1.462.500.000' },
      ],
    },
    {
      title: 'Komisi reseller 12,5%',
      description: 'Reseller menjual produk senilai Rp250.000 dengan komisi 12,5%.',
      rows: [
        { label: 'Komisi (250.000 × 12,5 ÷ 100)', value: 'Rp31.250', strong: true },
        { label: 'Sisa penjualan (250.000 − 31.250)', value: 'Rp218.750' },
      ],
    },
  ],
  about: {
    title: 'Rumus menghitung komisi',
    formula: ['Komisi = Nilai transaksi × Persentase komisi ÷ 100', 'Sisa penjualan = Nilai transaksi − Komisi'],
    paragraphs: [
      'Komisi adalah imbalan untuk orang yang membantu terjadinya penjualan, misalnya sales, agen, atau reseller. Besarnya biasanya berupa persentase dari nilai transaksi.',
      'Sisa penjualan adalah bagian yang tersisa untuk penjual atau pemilik barang setelah komisi dibayarkan. Angka ini belum dikurangi modal atau biaya lain, jadi bukan keuntungan bersih.',
      'Hasil dihitung sampai sen dan ditampilkan dalam format Rupiah. Kalkulator ini tidak menghitung pajak atas komisi karena aturan dan tarifnya bisa berbeda-beda.',
    ],
  },
  faqs: [
    {
      question: 'Apakah sisa penjualan sama dengan keuntungan?',
      answer:
        'Belum tentu. Sisa penjualan hanya nilai transaksi dikurangi komisi. Untuk mengetahui keuntungan, kurangi lagi dengan modal dan biaya lain, misalnya menggunakan Kalkulator Keuntungan.',
    },
    {
      question: 'Berapa persentase komisi yang umum?',
      answer:
        'Tidak ada angka baku. Besarnya tergantung kesepakatan dan jenis usaha. Gunakan persentase yang tertulis di perjanjian atau aturan perusahaanmu.',
    },
    {
      question: 'Apakah persen komisi boleh desimal?',
      answer: 'Boleh. Ketik dengan koma atau titik, misalnya 2,5 atau 2.5. Keduanya dibaca sebagai 2,5%.',
    },
    {
      question: 'Kenapa komisi tidak boleh lebih dari 100%?',
      answer:
        'Komisi 100% berarti seluruh nilai transaksi menjadi komisi. Lebih dari itu membuat sisa penjualan menjadi minus, yang tidak masuk akal untuk perhitungan komisi biasa.',
    },
    {
      question: 'Apakah kalkulator ini menghitung pajak komisi?',
      answer:
        'Tidak. Kalkulator ini hanya menghitung komisi dari persentase yang kamu masukkan. Untuk pajak, ikuti ketentuan resmi yang berlaku atau tanyakan kepada pihak yang berwenang.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-target-penjualan', 'kalkulator-persentase', 'kalkulator-keuntungan', 'kalkulator-diskon'],
}

import type { ToolPageContent } from '@/tools/types'

export const installmentContent: ToolPageContent = {
  slug: 'kalkulator-cicilan',
  seoTitle: 'Kalkulator Cicilan Online: Hitung Angsuran Bunga Flat dan Efektif (Anuitas)',
  seoDescription:
    'Hitung estimasi cicilan per bulan, total bunga, dan total pembayaran pinjaman dengan metode bunga Flat atau Efektif (Anuitas). Gratis, tanpa daftar.',
  intro:
    'Masukkan pokok pinjaman, suku bunga per tahun, tenor, lalu pilih metode bunga. Kalkulator ini memperkirakan cicilan bulanan, total bunga, dan total yang harus kamu bayar sampai lunas.',
  howTo: [
    'Isi Pokok pinjaman, yaitu jumlah uang yang dipinjam. Jika membeli barang dengan uang muka, isi harga barang dikurangi uang muka.',
    'Isi Suku bunga per tahun (% p.a.) sesuai penawaran. Isi 0 jika pinjaman tanpa bunga.',
    'Isi Tenor dalam bulan, misalnya 12 untuk satu tahun atau 36 untuk tiga tahun.',
    'Pilih metode: Flat atau Efektif (Anuitas). Tanyakan ke pemberi pinjaman metode mana yang dipakai.',
    'Tekan Hitung. Cicilan per bulan tampil besar, diikuti total pembayaran dan total bunga. Tekan Salin hasil atau Bagikan untuk mengirimnya.',
  ],
  examples: [
    {
      title: 'Metode Flat',
      description: 'Pinjaman Rp12.000.000 dengan bunga flat 10% per tahun selama 12 bulan.',
      rows: [
        { label: 'Bunga per bulan (12.000.000 × 10% ÷ 12)', value: 'Rp100.000' },
        { label: 'Cicilan pokok per bulan (12.000.000 ÷ 12)', value: 'Rp1.000.000' },
        { label: 'Cicilan per bulan', value: 'Rp1.100.000', strong: true },
        { label: 'Total bunga (100.000 × 12)', value: 'Rp1.200.000' },
        { label: 'Total pembayaran', value: 'Rp13.200.000' },
      ],
    },
    {
      title: 'Metode Efektif (Anuitas)',
      description: 'Pinjaman Rp12.000.000 dengan bunga efektif 12% per tahun (1% per bulan) selama 12 bulan.',
      rows: [
        { label: 'Cicilan per bulan', value: 'Rp1.066.185,46', strong: true },
        { label: 'Total pembayaran (cicilan × 12)', value: 'Rp12.794.225,57' },
        { label: 'Total bunga (total − pokok)', value: 'Rp794.225,57' },
      ],
    },
    {
      title: 'Pinjaman tanpa bunga (0%)',
      description: 'Cicilan barang Rp6.000.000 dengan bunga 0% selama 6 bulan. Hasilnya sama untuk kedua metode.',
      rows: [
        { label: 'Cicilan per bulan (6.000.000 ÷ 6)', value: 'Rp1.000.000', strong: true },
        { label: 'Total bunga', value: 'Rp0' },
        { label: 'Total pembayaran', value: 'Rp6.000.000' },
      ],
    },
  ],
  about: {
    title: 'Rumus cicilan Flat dan Efektif (Anuitas)',
    formula: [
      'Flat: Bunga per bulan = Pokok × (Bunga tahunan ÷ 100) ÷ 12',
      'Flat: Cicilan per bulan = Pokok ÷ Tenor + Bunga per bulan',
      'Flat: Total bunga = Bunga per bulan × Tenor',
      'Anuitas: r = (Bunga tahunan ÷ 100) ÷ 12',
      'Anuitas: Cicilan = Pokok × r × (1 + r)^Tenor ÷ ((1 + r)^Tenor − 1)',
      'Anuitas: Total bunga = Cicilan × Tenor − Pokok',
    ],
    paragraphs: [
      'Bunga Flat dihitung tetap dari pokok awal selama seluruh tenor. Karena itu besar bunga setiap bulan selalu sama, walaupun sisa utangmu terus berkurang. Metode ini sering dipakai untuk kredit kendaraan dan kredit barang.',
      'Bunga Efektif (Anuitas) dihitung dari sisa pokok yang belum dibayar. Cicilan per bulan tetap sama, tetapi porsi bunganya besar di awal lalu makin kecil, sementara porsi pokoknya makin besar. Metode ini umum dipakai untuk KPR dan kredit bank.',
      'Dengan angka bunga yang sama, metode Efektif biasanya menghasilkan total bunga yang lebih kecil daripada Flat. Jadi saat membandingkan penawaran, pastikan kamu tahu metode yang dipakai, bukan hanya angka persennya.',
      'Hasil kalkulator ini adalah estimasi. Angka resmi bisa berbeda karena biaya provisi, administrasi, asuransi, atau aturan pembulatan dari pemberi pinjaman. Bunga 0% dihitung langsung sebagai pokok dibagi tenor.',
    ],
  },
  faqs: [
    {
      question: 'Apa beda bunga Flat dan bunga Efektif?',
      answer:
        'Bunga Flat selalu dihitung dari pokok awal, jadi bunganya sama setiap bulan. Bunga Efektif dihitung dari sisa pokok, jadi porsi bunganya turun setiap bulan. Pada persentase yang sama, Efektif biasanya lebih murah.',
    },
    {
      question: 'Kenapa cicilan Anuitas tetap sama setiap bulan padahal bunganya turun?',
      answer:
        'Karena rumus anuitas mengatur agar jumlah cicilan tetap. Saat porsi bunga turun, porsi pembayaran pokoknya naik dengan jumlah yang sama, sehingga totalnya tidak berubah.',
    },
    {
      question: 'Bagaimana jika ada uang muka (DP)?',
      answer:
        'Kurangi harga barang dengan uang muka, lalu masukkan sisanya sebagai pokok pinjaman. Misalnya motor Rp25.000.000 dengan DP Rp5.000.000, maka pokok pinjamannya Rp20.000.000.',
    },
    {
      question: 'Bunga yang ditawarkan per bulan, bukan per tahun. Bagaimana mengisinya?',
      answer:
        'Kalikan dengan 12. Misalnya bunga 1% per bulan sama dengan 12% per tahun. Kalkulator ini meminta bunga per tahun (% p.a.).',
    },
    {
      question: 'Apakah hasilnya sama persis dengan tagihan dari bank atau leasing?',
      answer:
        'Belum tentu. Hasilnya adalah estimasi berdasarkan rumus standar. Pemberi pinjaman bisa menambahkan biaya lain atau memakai pembulatan berbeda. Gunakan hasil ini untuk perbandingan dan perencanaan.',
    },
    {
      question: 'Apakah data yang saya masukkan disimpan?',
      answer:
        'Tidak. Semua perhitungan dilakukan langsung di perangkatmu dan tidak dikirim ke server mana pun. Angka yang kamu ketik hilang saat halaman ditutup atau tombol Reset ditekan.',
    },
  ],
  related: ['kalkulator-bunga', 'kalkulator-tabungan', 'kalkulator-persentase', 'kalkulator-diskon'],
}
